"use client";

import { useState, useEffect } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<{ original: string; easy: string }[]>([]);
  const [capoResult, setCapoResult] = useState<{ capo: number; chords: string[] } | null>(null);

  const easyMap: Record<string, string> = {
    F: "Fmaj7 (no barre)",
    Bm: "Bm7 or Capo 2 → Am shape",
    Bb: "Capo 3 → G shape",
    Eb: "Capo 1 → D shape",
    Ab: "Capo 1 → G shape",
    "C#m": "Capo 4 → Am shape",
  };

  const NOTES = ["C","C#","D","Eb","E","F","F#","G","Ab","A","Bb","B"];

  function transposeChord(chord: string, steps: number) {
    const match = chord.match(/^([A-G][b#]?)(.*)$/);
    if (!match) return chord;

    const [, root, suffix] = match;
    const index = NOTES.indexOf(root);
    if (index === -1) return chord;

    const newIndex = (index - steps + 12) % 12;
    return NOTES[newIndex] + suffix;
  }

  function getBestCapo(chords: string[]) {
    const easyChords = ["C","G","D","A","E","Am","Em","Dm"];

    let bestCapo = 0;
    let bestScore = -1;
    let bestSet: string[] = [];

    for (let capo = 0; capo < 12; capo++) {
      const transposed = chords.map(c => transposeChord(c, capo));
      const score = transposed.filter(c => easyChords.includes(c)).length;

      if (score > bestScore) {
        bestScore = score;
        bestCapo = capo;
        bestSet = transposed;
      }
    }

    return { capo: bestCapo, chords: bestSet };
  }

  const simplifyChords = () => {
    const chords = input.trim().split(" ").filter(Boolean);

    const output = chords.map((chord) => ({
      original: chord,
      easy: easyMap[chord] || "Open chord (already easy)",
    }));

    setResult(output);
    setCapoResult(getBestCapo(chords));
  };

  // 🎸 Render VexChords diagrams
  useEffect(() => {
    if (!capoResult || !(window as any).VexChords) return;

    const VexChords = (window as any).VexChords;

    capoResult.chords.forEach((chord, index) => {
      const container = document.getElementById(`chord-${index}`);
      if (!container) return;

      container.innerHTML = ""; // clear previous

      // Basic chord shapes (expand later)
      const shapes: Record<string, number[]> = {
        C: [0,3,2,0,1,0],
        G: [3,2,0,0,0,3],
        D: [-1,-1,0,2,3,2],
        Am: [-1,0,2,2,1,0],
        Em: [0,2,2,0,0,0],
      };

      if (!shapes[chord]) return;

      new VexChords(container, {
        strings: 6,
        frets: 5,
        position: 1,
        barres: [],
        chord: shapes[chord],
      });
    });
  }, [capoResult]);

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

      {capoResult && (
        <div style={{ marginTop: "30px", background: "#eef", padding: "15px", borderRadius: "8px" }}>
          <h3>🎯 Best Capo Position: {capoResult.capo}</h3>
          <p>👉 Play:</p>
          <strong>{capoResult.chords.join(" ")}</strong>
        </div>
      )}

      {capoResult && (
        <div style={{ marginTop: "30px" }}>
          <h3>🎸 Chord Diagrams</h3>

          {capoResult.chords.map((chord, index) => (
            <div key={index} style={{ marginBottom: "20px" }}>
              <p><strong>{chord}</strong></p>
              <div id={`chord-${index}`}></div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}