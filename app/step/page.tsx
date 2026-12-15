"use client";

import { useState } from "react";
import { ColorSwatch } from "../components/ColorSwatch";
import { SizeInput } from "../components/SizeInput";

type Channel = "red" | "green" | "blue" | "gray";

export default function StepPage() {
  const [channel, setChannel] = useState<Channel>("red");
  const [input, setInput] = useState("16");
  const [valueInput, setValueInput] = useState("0");
  const [size, setSize] = useState(400);
  const step = Number(input);
  const valid = /^\d+$/.test(input) && step >= 1 && step <= 255;
  const values = valid ? Array.from({ length: Math.ceil(255 / step) }, (_, i) => i * step).concat(255) : [];
  const value = Number(valueInput);
  const valueValid = /^\d+$/.test(valueInput) && value >= 0 && value <= 255;
  const previous = [...values].reverse().find((candidate) => candidate < value);
  const next = values.find((candidate) => candidate > value);
  const rgb: [number, number, number] = channel === "red" ? [value, 0, 0] : channel === "green" ? [0, value, 0] : channel === "blue" ? [0, 0, value] : [value, value, value];

  return (
    <main className="page">
      <div className="content rgb-content">
        <div className="settings-row rgb-settings">
          <div className="step-field">
            <label htmlFor="channel">色</label>
            <select id="channel" value={channel} onChange={(event) => setChannel(event.target.value as Channel)}>
              <option value="red">R</option>
              <option value="green">G</option>
              <option value="blue">B</option>
              <option value="gray">Gray</option>
            </select>
          </div>
          <div className="step-field">
            <label htmlFor="step-size">刻み幅</label>
            <input id="step-size" type="number" min="1" max="255" step="1" value={input} onChange={(event) => setInput(event.target.value)} aria-invalid={!valid} aria-describedby={!valid ? "step-error" : undefined} />
          </div>
          <SizeInput initialSize={400} onSizeChange={setSize} />
          {!valid && <p id="step-error" className="help error" role="alert">刻み幅は 1〜255 の整数を入力してください。</p>}
        </div>
        <div className="step-display">
          <div className="step-controls">
            <button type="button" onClick={() => setValueInput(String(previous))} disabled={!valid || !valueValid || previous === undefined}>前へ</button>
            <input aria-label="色の値" type="number" min="0" max="255" step="1" value={valueInput} onChange={(event) => setValueInput(event.target.value)} aria-invalid={!valueValid} aria-describedby={!valueValid ? "value-error" : undefined} />
            <button type="button" onClick={() => setValueInput(String(next))} disabled={!valid || !valueValid || next === undefined}>次へ</button>
          </div>
          {!valueValid && <p id="value-error" className="help error" role="alert">色の値は 0〜255 の整数を入力してください。</p>}
          <div className="rgb-preview step-preview">
            {valueValid && <ColorSwatch rgb={rgb} size={size} />}
          </div>
        </div>
      </div>
    </main>
  );
}
