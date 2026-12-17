/**
 * The 3D gravel bike and rider on the home page (`public/models/rider.glb`), drawn into one small transparent canvas that
 * `road.ts` keeps on the road. The camera never moves: the road is the page's own SVG, and this canvas is only the
 * rider. At load the model is grounded and centred between its hubs; each frame the wheels spin at their real
 * radius, the cranks turn, and the legs are re-posed to follow the pedals. A frame is drawn only when `road.ts`
 * asks for one (while the rider is moving).
 *
 * The model is the exported "joao-gravel-bike-rider v3.glb", compressed for the web with
 * `npx @gltf-transform/cli optimize in.glb public/models/rider.glb --compress meshopt --join false --flatten false
 * --instance false --palette false --simplify false`, which keeps the node names `PARTS` relies on.
 */
import {
  ACESFilmicToneMapping,
  AdditiveBlending,
  Box3,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  type Material,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  type Object3D,
  OrthographicCamera,
  PlaneGeometry,
  PMREMGenerator,
  Quaternion,
  Scene,
  SphereGeometry,
  Sprite,
  SpriteMaterial,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export interface Pose {
  /**
   * The way the bike faces on the page, in radians (atan2 of the road's tangent, plus π once it has turned round to
   * ride back): 0 facing right, π/2 facing down the page, which is towards the viewer, π facing left.
   */
  heading: number;
  /** Lean into the bend, in radians; positive leans to the rider's right. */
  bank: number;
  /** Distance ridden, in CSS pixels, always counting up: turns the wheels forwards. */
  distance: number;
  /** Distance pedalled, in CSS pixels: turns the cranks; it stands still while he coasts. */
  crank: number;
  /** 0 by day, 1 at night: dims the sun, brings up a rim light and the lamp. */
  night: number;
  /** CSS pixels per millisecond: the pennant leans back and flutters with it. */
  speed: number;
  /** Seconds, for the pennant's flutter. */
  time: number;
  /** 0 to 1: how much the rider turns his head to look out of the page, as he passes a project. */
  look: number;
}

export interface Bike {
  /** Canvas size in CSS pixels, and how many CSS pixels one metre of bike takes. */
  resize(size: number, pixelsPerUnit: number): void;
  render(pose: Pose): void;
  dispose(): void;
}

/** Which node of the model is which part: the names its exporter gave them. */
const PARTS = {
  root: 'GravelBikeAndRider',
  wheels: ['RearWheel', 'FrontWheel'],
  cranks: 'Crankset',
  legs: 'PedalingLegs',
  bars: 'bar_centre',
  saddle: 'saddle',
  rider: 'CyclistRider',
  /** Everything that turns with the head. */
  head: (name: string) => name === 'rider_head' || name === 'rider_glasses' || name.startsWith('helmet_'),
  /** Thigh, shin and shoe for each leg, and the pedal it rides on. */
  leg: [
    { thigh: 'mesh_101', shin: 'mesh_102', shoe: 'mesh_103' },
    { thigh: 'mesh_104', shin: 'mesh_105', shoe: 'mesh_106' }
  ],
  pedals: ['pedal_r', 'pedal_l']
};

const GEAR = 0.55;

function radialTexture(inner: string, outer: string) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  gradient.addColorStop(0, inner);
  gradient.addColorStop(1, outer);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

/** The two ends of a limb segment, in `space`: where its geometry starts and stops along the node's own y axis. */
function segmentEnds(node: Object3D, space: Object3D) {
  node.updateWorldMatrix(true, true);
  const origin = new Vector3().setFromMatrixPosition(node.matrixWorld);
  const axis = new Vector3().setFromMatrixColumn(node.matrixWorld, 1).normalize();
  let min = Infinity;
  let max = -Infinity;
  const point = new Vector3();
  node.traverse((child) => {
    if (!(child instanceof Mesh)) return;
    const position = child.geometry.attributes.position;
    for (let i = 0; i < position.count; i++) {
      const t = point.fromBufferAttribute(position, i).applyMatrix4(child.matrixWorld).sub(origin).dot(axis);
      if (t < min) min = t;
      if (t > max) max = t;
    }
  });
  return [
    space.worldToLocal(origin.clone().addScaledVector(axis, min)),
    space.worldToLocal(origin.clone().addScaledVector(axis, max))
  ];
}

/** Knee for a two-link leg in the side plane: `bend` (±1) picks which way it bends. */
function knee(hip: Vector3, ankle: Vector3, thigh: number, shin: number, bend: number, out: Vector3) {
  const dx = ankle.x - hip.x;
  const dy = ankle.y - hip.y;
  const d = Math.min(Math.hypot(dx, dy), thigh + shin - 1e-4);
  const cos = Math.min(1, Math.max(-1, (thigh * thigh + d * d - shin * shin) / (2 * thigh * d)));
  const angle = Math.atan2(dy, dx) + bend * Math.acos(cos);
  return out.set(hip.x + Math.cos(angle) * thigh, hip.y + Math.sin(angle) * thigh, out.z);
}

export async function createBike(canvas: HTMLCanvasElement, url: string): Promise<Bike> {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(url);

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = ACESFilmicToneMapping;
  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.environment = environment;
  const camera = new OrthographicCamera(-1, 1, 1, -1, 0.1, 20);
  camera.position.set(0, 0, 10);
  camera.lookAt(0, 0, 0);

  const skyDay = new Color('#ffffff');
  const skyNight = new Color('#8fa9c9');
  const groundDay = new Color('#bfe8dc');
  const groundNight = new Color('#0b2b3a');
  const hemi = new HemisphereLight(skyDay, groundDay, 1.2);
  const key = new DirectionalLight('#ffffff', 2.4);
  key.position.set(3, 5, 6);
  const rim = new DirectionalLight('#bfe8dc', 0);
  rim.position.set(-3, 4, -5);
  scene.add(hemi, key, rim);

  // A fixed tilt so we see a little of the top (set once the model is measured), the heading, the lean into a bend.
  const tilt = new Group();
  const yaw = new Group();
  const bank = new Group();
  scene.add(tilt);
  tilt.add(yaw);
  yaw.add(bank);

  const find = (within: Object3D, name: string) => {
    const node = within.getObjectByName(name);
    if (!node) throw new Error(`rider.glb has no node named ${name}`);
    return node;
  };

  // Stand the model up straight (its file keeps the lean it had when exported), on the ground, centred between hubs.
  const model = find(gltf.scene, PARTS.root);
  const part = (name: string) => find(model, name);
  model.position.set(0, 0, 0);
  model.rotation.set(0, 0, 0);
  bank.add(model);
  model.updateWorldMatrix(true, true);
  const wheels = PARTS.wheels.map(part);
  const hubs = wheels.map((wheel) => wheel.getWorldPosition(new Vector3()));
  const ground = Math.min(...wheels.map((wheel) => new Box3().setFromObject(wheel).min.y));
  const radius = hubs[0].y - ground;
  model.position.set(-(hubs[0].x + hubs[1].x) / 2, -ground, 0);
  model.updateWorldMatrix(true, true);
  model.traverse((node) => {
    if (node instanceof Mesh) node.frustumCulled = false;
  });
  const wheelRest = wheels.map((wheel) => wheel.rotation.z);

  // Legs: hip, knee and ankle from the geometry, so they follow the pedals at any crank angle.
  const cranks = part(PARTS.cranks);
  const crankRest = cranks.rotation.z;
  // The limb nodes are children of the legs group: their positions are in its space.
  const space = part(PARTS.legs);
  const bb = space.worldToLocal(cranks.getWorldPosition(new Vector3()));
  const legs = PARTS.leg.map((names) => {
    const thigh = part(names.thigh);
    const shin = part(names.shin);
    const shoe = part(names.shoe);
    const [thighA, thighB] = segmentEnds(thigh, space);
    const [hip, kneeAt] = thighA.y > thighB.y ? [thighA, thighB] : [thighB, thighA];
    const [shinA, shinB] = segmentEnds(shin, space);
    const ankle = shinA.distanceTo(kneeAt) > shinB.distanceTo(kneeAt) ? shinA : shinB;
    const shoeAt = shoe.position.clone();
    const pedals = PARTS.pedals.map((name) => space.worldToLocal(new Box3().setFromObject(part(name)).getCenter(new Vector3())));
    const pedal = pedals.reduce((best, p) => (Math.abs(p.z - shoeAt.z) < Math.abs(best.z - shoeAt.z) ? p : best));
    const thighLength = Math.hypot(kneeAt.x - hip.x, kneeAt.y - hip.y);
    const shinLength = Math.hypot(ankle.x - kneeAt.x, ankle.y - kneeAt.y);
    const probe = new Vector3(0, 0, kneeAt.z);
    const bend = knee(hip, ankle, thighLength, shinLength, 1, probe).distanceTo(kneeAt) < knee(hip, ankle, thighLength, shinLength, -1, probe.clone()).distanceTo(kneeAt) ? 1 : -1;
    return {
      thigh, shin, shoe, hip, kneeAt, ankle, pedal, thighLength, shinLength, bend,
      thighRest: { position: thigh.position.clone(), quaternion: thigh.quaternion.clone(), dir: kneeAt.clone().sub(hip).normalize() },
      shinRest: { position: shin.position.clone(), quaternion: shin.quaternion.clone(), dir: ankle.clone().sub(kneeAt).normalize() },
      shoeRest: shoeAt
    };
  });

  const scratch = { pedal: new Vector3(), ankle: new Vector3(), knee: new Vector3(), dir: new Vector3(), q: new Quaternion(), v: new Vector3() };
  function pedal(turn: number) {
    cranks.rotation.z = crankRest + turn;
    const cos = Math.cos(turn);
    const sin = Math.sin(turn);
    for (const leg of legs) {
      const { pedal: p, ankle: a, knee: k, dir, q, v } = scratch;
      const rx = leg.pedal.x - bb.x;
      const ry = leg.pedal.y - bb.y;
      p.set(bb.x + rx * cos - ry * sin, bb.y + rx * sin + ry * cos, leg.pedal.z);
      a.copy(leg.ankle).add(p).sub(leg.pedal);
      k.z = leg.kneeAt.z;
      knee(leg.hip, a, leg.thighLength, leg.shinLength, leg.bend, k);
      // Thigh turns about the hip.
      q.setFromUnitVectors(leg.thighRest.dir, dir.copy(k).sub(leg.hip).normalize());
      leg.thigh.quaternion.copy(q).multiply(leg.thighRest.quaternion);
      leg.thigh.position.copy(v.copy(leg.thighRest.position).sub(leg.hip).applyQuaternion(q).add(leg.hip));
      // Shin moves with the knee and turns about it.
      q.setFromUnitVectors(leg.shinRest.dir, dir.copy(a).sub(k).normalize());
      leg.shin.quaternion.copy(q).multiply(leg.shinRest.quaternion);
      leg.shin.position.copy(v.copy(leg.shinRest.position).sub(leg.kneeAt).applyQuaternion(q).add(k));
      // Shoe stays on the pedal.
      leg.shoe.position.copy(leg.shoeRest).add(p).sub(leg.pedal);
    }
  }

  // Head on its own pivot at the neck, so he can glance out of the page.
  const riderNode = part(PARTS.rider);
  const headParts = riderNode.children.filter((child) => PARTS.head(child.name));
  const headBox = new Box3();
  for (const piece of headParts) headBox.expandByObject(piece);
  const neck = headBox.getCenter(new Vector3()).setY(headBox.min.y + 0.03);
  const head = new Group();
  head.position.copy(riderNode.worldToLocal(neck.clone()));
  riderNode.add(head);
  head.updateWorldMatrix(true, false);
  for (const piece of headParts) head.attach(piece);

  // Coral pennant on a whip behind the saddle; it leans back and flutters with speed.
  const saddleBox = new Box3().setFromObject(part(PARTS.saddle));
  const pennant = new Group();
  pennant.position.set(saddleBox.min.x + 0.04, saddleBox.min.y - 0.28, -0.07);
  bank.add(pennant);
  const poleTop = new Vector3(-0.11, 0.62, 0);
  const pole = new Mesh(new CylinderGeometry(0.006, 0.006, poleTop.length(), 8), new MeshStandardMaterial({ color: '#1d2b31', roughness: 0.5 }));
  pole.position.copy(poleTop).multiplyScalar(0.5);
  pole.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), poleTop.clone().normalize());
  pennant.add(pole);
  const flagW = 0.34;
  const flagH = 0.16;
  const flagGeometry = new PlaneGeometry(flagW, flagH, 12, 2);
  const flagPos = flagGeometry.attributes.position;
  for (let i = 0; i < flagPos.count; i++) {
    const tip = (flagW / 2 - flagPos.getX(i)) / flagW;
    flagPos.setY(i, flagPos.getY(i) * (1 - tip * 0.94));
  }
  const flagRest = Float32Array.from(flagPos.array as Float32Array);
  const flag = new Mesh(flagGeometry, new MeshStandardMaterial({ color: '#ff7f6b', roughness: 0.55, side: DoubleSide }));
  flag.position.set(poleTop.x - flagW / 2, poleTop.y - flagH / 2, 0);
  pennant.add(flag);
  function flutter(time: number, amplitude: number) {
    for (let i = 0; i < flagPos.count; i++) {
      const x = flagRest[i * 3];
      const tip = Math.min(1, Math.max(0, (flagW / 2 - x) / flagW));
      const wave = amplitude ? Math.sin(time * 9.5 + tip * 5) * amplitude * tip : 0;
      flagPos.setXYZ(i, x, flagRest[i * 3 + 1] + wave * 0.4, flagRest[i * 3 + 2] + wave);
    }
    flagPos.needsUpdate = true;
    flagGeometry.computeVertexNormals();
  }

  const shadow = new Mesh(
    new PlaneGeometry(2.1, 0.75),
    new MeshBasicMaterial({ map: radialTexture('rgba(11,43,58,0.42)', 'rgba(11,43,58,0)'), transparent: true, depthWrite: false })
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.002;
  yaw.add(shadow);

  // Lamp on the bars: lit at night, with a glow and a pool of light on the road ahead.
  const lampAt = bank.worldToLocal(new Box3().setFromObject(part(PARTS.bars)).getCenter(new Vector3())).add(new Vector3(0.06, -0.06, 0));
  const lampMat = new MeshBasicMaterial({ color: '#fff6d8', transparent: true, opacity: 0 });
  const lamp = new Mesh(new SphereGeometry(0.028, 10, 8), lampMat);
  lamp.position.copy(lampAt);
  bank.add(lamp);
  const glowMat = new SpriteMaterial({
    map: radialTexture('rgba(255,246,216,0.9)', 'rgba(255,246,216,0)'),
    blending: AdditiveBlending,
    transparent: true,
    depthWrite: false,
    opacity: 0
  });
  const glow = new Sprite(glowMat);
  glow.scale.set(0.55, 0.55, 1);
  glow.position.copy(lampAt);
  bank.add(glow);
  const beamMat = new MeshBasicMaterial({
    map: radialTexture('rgba(255,246,216,0.55)', 'rgba(255,246,216,0)'),
    blending: AdditiveBlending,
    transparent: true,
    depthWrite: false,
    opacity: 0
  });
  const beam = new Mesh(new PlaneGeometry(1.6, 0.7), beamMat);
  beam.rotation.x = -Math.PI / 2;
  beam.position.set(1.35, 0.004, 0);
  yaw.add(beam);

  let unitPixels = 64;
  tilt.rotation.x = 0.3;

  return {
    resize(size, pixelsPerUnit) {
      unitPixels = pixelsPerUnit;
      renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
      renderer.setSize(size, size, false);
      const half = size / 2 / pixelsPerUnit;
      camera.left = -half;
      camera.right = half;
      camera.top = half;
      camera.bottom = -half;
      camera.updateProjectionMatrix();
    },
    render({ heading, bank: lean, distance, crank, night, speed, time, look }) {
      // Down the page is towards the viewer (+z), so riding down shows the rider's face.
      yaw.rotation.y = -heading;
      bank.rotation.x = lean;
      const spin = -(distance / unitPixels) / radius;
      wheels.forEach((wheel, i) => (wheel.rotation.z = wheelRest[i] + spin));
      pedal((-(crank / unitPixels) / radius) * GEAR);
      // Head turns towards the viewer, as far as a neck turns.
      head.rotation.y = Math.max(-0.9, Math.min(0.9, Math.atan2(-Math.cos(heading), Math.sin(heading)))) * look;
      pennant.rotation.z = Math.min(0.55, speed * 0.9);
      flutter(time, speed > 0.02 ? Math.min(0.012 + speed * 0.03, 0.05) : 0);

      hemi.color.lerpColors(skyDay, skyNight, night);
      hemi.groundColor.lerpColors(groundDay, groundNight, night);
      hemi.intensity = 1.2 - night * 0.5;
      key.intensity = 2.4 - night * 1.8;
      rim.intensity = night * 3.5;
      scene.environmentIntensity = 1 - night * 0.65;
      lampMat.opacity = night;
      glowMat.opacity = night;
      beamMat.opacity = night * 0.8;
      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((node: Object3D) => {
        if (node instanceof Mesh || node instanceof Sprite) {
          node.geometry.dispose();
          const material = node.material as Material & { map?: CanvasTexture | null };
          material.map?.dispose();
          material.dispose();
        }
      });
      environment.dispose();
      renderer.dispose();
    }
  };
}
