"use client";

import { useState } from "react";

export function SizeInput({ initialSize, onSizeChange }: { initialSize: number; onSizeChange: (size: number) => void }) {
  const [input, setInput] = useState(String(initialSize));
  const value = Number(input);
  const valid = /^\d+$/.test(input) && value >= 1 && value <= 2000;

  return (
    <div className="size-control">
      <label htmlFor="swatch-size">色のサイズ</label>
      <input
        id="swatch-size"
        type="number"
        min="1"
        max="2000"
        step="1"
        value={input}
        onChange={(event) => {
          const next = event.target.value;
          setInput(next);
          const size = Number(next);
          if (/^\d+$/.test(next) && size >= 1 && size <= 2000) onSizeChange(size);
        }}
        aria-invalid={!valid}
        aria-describedby={!valid ? "swatch-size-error" : undefined}
      />
      <span>px</span>
      {!valid && <span id="swatch-size-error" className="help error" role="alert">1〜2000 の整数を入力してください。</span>}
    </div>
  );
}
