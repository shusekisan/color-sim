"use client";

import { useState } from "react";
import { ColorSwatch } from "./components/ColorSwatch";
import { SizeInput } from "./components/SizeInput";

const groups = [
  { name: "赤", description: "RED", color: "red" },
  { name: "緑", description: "GREEN", color: "green" },
  { name: "青", description: "BLUE", color: "blue" },
  { name: "グレースケール", description: "GRAYSCALE", color: "gray" },
] as const;

export default function Home() {
  const [input, setInput] = useState("16");
  const [size, setSize] = useState(120);
  const step = Number(input);
  const valid =
    /^\d+$/.test(input) && Number.isInteger(step) && step >= 1 && step <= 255;
  const values = valid
    ? Array.from({ length: Math.ceil(255 / step) }, (_, i) => i * step).concat(
        255,
      )
    : [];

  return (
    <main className="page">
      <div className="content">
        <div className="settings-row">
          <div className="control">
            <div className="input-wrap">
              <input
                id="step"
                aria-label="刻み幅"
                type="number"
                min="1"
                max="255"
                step="1"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                aria-invalid={!valid}
                aria-describedby={!valid ? "step-help" : undefined}
              />
              <span> / 255</span>
            </div>
            {!valid && (
              <p id="step-help" className="help error" role="alert">
                1〜255 の整数を入力してください。
              </p>
            )}
          </div>
        <SizeInput initialSize={120} onSizeChange={setSize} />
        </div>
        {groups.map((group, index) => (
          <section className="group" key={group.color}>
            <div className="group-heading">
              <div className="group-title">
                <span className={`group-dot ${group.color}`} />
                <h2>{group.name}</h2>
                <span className="group-en">{group.description}</span>
              </div>
              <span className="group-number">0{index + 1} / 04</span>
            </div>
            <div className="swatches" style={{ gridTemplateColumns: `repeat(auto-fill, ${size}px)` }}>
              {values.map((value) => {
                const rgb: [number, number, number] =
                  group.color === "red"
                    ? [value, 0, 0]
                    : group.color === "green"
                      ? [0, value, 0]
                      : group.color === "blue"
                        ? [0, 0, value]
                        : [value, value, value];
                return <ColorSwatch key={value} rgb={rgb} size={size} />;
              })}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
