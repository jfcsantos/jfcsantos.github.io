'use client';

import { useState } from 'react';

const SERVERS = 3;

export function RoundRobinDemo() {
  const [counts, setCounts] = useState<number[]>(Array(SERVERS).fill(0));
  const [last, setLast] = useState<number | null>(null);
  const total = counts.reduce((sum, count) => sum + count, 0);

  const send = () => {
    const next = last === null ? 0 : (last + 1) % SERVERS;
    setCounts((current) => current.map((count, index) => (index === next ? count + 1 : count)));
    setLast(next);
  };

  const reset = () => {
    setCounts(Array(SERVERS).fill(0));
    setLast(null);
  };

  return (
    <div className="demo">
      <div className="demo__servers" aria-live="polite">
        {counts.map((count, index) => (
          <div key={index} className={last === index ? 'demo__server demo__server--active' : 'demo__server'}>
            <strong>Server {index + 1}</strong>
            <span className="demo__count">{count}</span>
            <span className="demo__note">
              {last === index ? 'just handled one' : total === 0 ? 'idle' : 'waiting its turn'}
            </span>
          </div>
        ))}
      </div>
      <div className="demo__actions">
        <button type="button" className="button button--solid" onClick={send}>
          Send a request
        </button>
        <button type="button" className="button button--outline" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}
