export function SwissGridXRay({ scrollRatio }: { scrollRatio: number }) {
  return (
    <>
      <div className="sd-xray-overlay" aria-hidden="true">
        <div className="sd-xray-cols">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div key={idx} className="sd-xray-col" />
          ))}
        </div>
      </div>

      <div className="sd-xray-hud sd-tabular" aria-live="polite">
        SWISS 12-COL RAIL · 24PX BASELINE · SCROLL {Math.round(scrollRatio * 100)}% · PRESS G TO EXIT
      </div>
    </>
  );
}
