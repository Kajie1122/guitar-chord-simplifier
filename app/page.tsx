"use client";

import { useState } from "react";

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

  // 🎵 Notes for transposing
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

  // 🎸 Simple chord diagrams (can expand later)
  const chordImages: Record<string, string> = {
    C: "https://www.chordbank.com/media/c-chord.png",
    G: "https://www.chordbank.com/media/g-chord.png",
    D: "https://www.chordbank.com/media/d-chord.png",
    Am: "https://www.chordbank.com/media/am-chord.png",
    Em: "https://www.chordbank.com/media/em-chord.png",
  };

  const simplifyChords = () => {
    const chords = input.trim().split(" ").filter(Boolean);

    // original easy suggestions
    const output = chords.map((chord) => ({
      original: chord,
      easy: easyMap[chord] || "Open chord (already easy)",
    }));

    setResult(output);

    // 🎯 capo calculation
    const capo = getBestCapo(chords);
    setCapoResult(capo);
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

      {/* Original simplification */}
      <div style={{ marginTop: "20px" }}>
        {result.map((item, index) => (
          <div key={index}>
            <strong>{item.original}</strong> → {item.easy}
          </div>
        ))}
      </div>

      {/* 🎯 Capo result */}
      {capoResult && (
        <div style={{ marginTop: "30px", background: "#eef", padding: "15px", borderRadius: "8px" }}>
          <h3>🎯 Best Capo Position: {capoResult.capo}</h3>
          <p>👉 Play these chords:</p>
          <strong>{capoResult.chords.join(" ")}</strong>
        </div>
      )}

      {/* 🎸 Chord diagrams */}
      {capoResult && (
        <div style={{ marginTop: "30px" }}>
          <h3>🎸 Chord Diagrams</h3>

          {capoResult.chords.map((chord, i) => (
            <div key={i} style={{ marginBottom: "15px" }}>
              <p><strong>{chord}</strong></p>

              {chordImages[chord] ? (
                <img src={chordImages[chord]} width={120} />
              ) : (
                <p style={{ fontSize: "12px", color: "gray" }}>
                  Diagram not available
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {result.length > 0 && (
        <p style={{ marginTop: "20px" }}>
          💡 Tip: Use a capo to simplify difficult keys!
        </p>
      )}
    </main>
  );
}