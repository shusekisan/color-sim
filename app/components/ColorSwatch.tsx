import styles from "./ColorSwatch.module.css";

type ColorSwatchProps = {
  /** RGB channels, each between 0 and 255. */
  rgb: readonly [number, number, number];
  /** A pixel value or a percentage of the parent element's width. */
  size: number | `${number}%`;
};

export function ColorSwatch({ rgb, size }: ColorSwatchProps) {
  const channels = rgb.map((channel) =>
    Number.isFinite(channel) ? Math.min(255, Math.max(0, Math.round(channel))) : 0,
  );
  const label = channels.join(", ");

  return (
    <div style={{ width: size }}>
      <div className={styles.label}>{label}</div>
      <div
        className={styles.color}
        style={{ backgroundColor: `rgb(${channels.join(", ")})` }}
        aria-label={`RGB ${label}`}
        role="img"
      />
    </div>
  );
}
