"use client";

import { useState } from "react";
import { ColorSwatch } from "../components/ColorSwatch";
import { SizeInput } from "../components/SizeInput";

const channels = [
  { key: "red", name: "赤", letter: "R" },
  { key: "green", name: "緑", letter: "G" },
  { key: "blue", name: "青", letter: "B" },
] as const;

export default function RgbPage() {
  const [size, setSize] = useState(400);
  const [values, setValues] = useState<[string, string, string]>([
    "80",
    "140",
    "210",
  ]);
  const valid = values.map(
    (value) => /^\d+$/.test(value) && Number(value) <= 255,
  );
  const rgb: [number, number, number] = [
    Number(values[0]),
    Number(values[1]),
    Number(values[2]),
  ];

  return (
    <main className="page">
      <div className="content rgb-content">
        <section className="rgb-panel" aria-labelledby="rgb-heading">
          <div className="settings-row rgb-settings">
          <div className="rgb-inputs">
            {channels.map((channel, index) => (
              <div className="rgb-field" key={channel.key}>
                <label htmlFor={channel.key}>
                  <span className={`group-dot ${channel.key}`} /> {channel.name}{" "}
                  <span>{channel.letter}</span>
                </label>
                <input
                  id={channel.key}
                  type="number"
                  min="0"
                  max="255"
                  step="1"
                  value={values[index]}
                  onChange={(event) => {
                    const next = [...values] as [string, string, string];
                    next[index] = event.target.value;
                    setValues(next);
                  }}
                  aria-invalid={!valid[index]}
                  aria-describedby="rgb-help"
                />
              </div>
            ))}
          </div>
          <SizeInput initialSize={400} onSizeChange={setSize} />
          </div>
          {!valid.every(Boolean) && (
            <p className="help error" role="alert">
              各値に 0〜255 の整数を入力してください。
            </p>
          )}
        </section>
        <section className="rgb-preview" aria-labelledby="preview-heading">
          {valid.every(Boolean) ? (
            <ColorSwatch rgb={rgb} size={size} />
          ) : (
            <p className="rgb-description">
              有効な RGB 値を入力すると色が表示されます。
            </p>
          )}
        </section>
      </div>
    </main>
  );
}
