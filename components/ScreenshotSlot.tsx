/**
 * A browser frame (and optional phone frame) for a product screenshot.
 * Pass `image` / `mobileImage` to show real screenshots; without them a
 * labelled placeholder is drawn.
 */
export function ScreenshotSlot({
  label,
  image,
  mobileImage,
  phone = true,
  wide = false
}: {
  label: string;
  image?: string;
  mobileImage?: string;
  phone?: boolean;
  wide?: boolean;
}) {
  return (
    <div className={wide ? 'shot shot--wide' : 'shot'}>
      <div className="shot__browser">
        <div className="shot__bar" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="shot__image" src={image} alt={`${label} screenshot`} />
        ) : (
          <div className="shot__placeholder">
            <div className="shot__skeleton" aria-hidden="true">
              <i />
              <div>
                <i />
                <i />
                <i />
              </div>
            </div>
            <span className="shot__label">[{label.toUpperCase()} SCREENSHOT]</span>
          </div>
        )}
      </div>
      {phone ? (
        <div className="shot__phone">
          {mobileImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="shot__image" src={mobileImage} alt={`${label} on a phone`} />
          ) : (
            <>
              <i aria-hidden="true" />
              <i aria-hidden="true" />
              <i aria-hidden="true" />
              <span>[MOBILE]</span>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
