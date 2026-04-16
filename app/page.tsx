"use client";

import { useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{ original: string; easy: string }[]>([]);

  const easyMap: Record<string, string> = {
    F: "Fmaj7 (no barre)",
    Bm: "Bm7 or Capo 2 → Am shape",
    Bb: "Capo 3 → G shape",
    Eb: "Capo 1 → D shape",
    Ab: "Capo 1 → G shape",
    "C#m": "Capo 4 → Am shape",
  };

  const simplifyChords = () => {
    const chords = input.trim().split(" ").filter(Boolean);

    const output = chords.map((chord) => ({
      original: chord,
      easy: easyMap[chord] || "Open chord (already easy)",
    }));

    setResult(output);
  };

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>🎸 Guitar Chord Simplifier</h1>
      <p>Enter chords (e.g. C G Am F)</p>

      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="C G Am F"
        style={{
          padding: "10px",
          width: "100%",
          maxWidth: "400px",
          marginTop: "10px",
        }}
      />

      <br />

      <button
        onClick={simplifyChords}
        style={{
          marginTop: "15px",
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Find Easier Version
      </button>

      <div style={{ marginTop: "20px" }}>
        {result.map((item, index) => (
          <div key={index}>
            <strong>{item.original}</strong> → {item.easy}
          </div>
        ))}
      </div>

      {result.length > 0 && (
        <p style={{ marginTop: "20px" }}>
          💡 Tip: Use a capo to simplify difficult keys!
        </p>
      )}
    </main>
  );
}