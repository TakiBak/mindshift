(function (root) {
  const puzzles = [
    { id: 1, title: "Impulsfolge", icon: "◌", difficulty: 1, type: "choice", instruction: "Welches Symbol setzt die Folge logisch fort?", prompt: ["▲", "●", "▲", "●", "▲", "?"], options: ["■", "●", "◆", "▲"], answer: 1, hint: "Die Formen wechseln sich immer ab.", explanation: "Dreieck und Kreis alternieren – als Nächstes folgt der Kreis." },
    { id: 2, title: "Fremdsignal", icon: "◇", difficulty: 1, type: "choice", instruction: "Ein Element folgt einer anderen Regel. Finde es.", prompt: ["16", "25", "36", "48", "64"], options: ["16", "25", "36", "48", "64"], answer: 3, hint: "Vier Zahlen sind Quadratzahlen.", explanation: "16, 25, 36 und 64 sind Quadratzahlen. 48 ist das Fremdsignal." },
    { id: 3, title: "Echokammer", icon: "⌁", difficulty: 2, type: "memory", instruction: "Merke dir den Impuls und wiederhole ihn in derselben Reihenfolge.", sequence: [2, 0, 3, 1, 2], labels: ["I", "II", "III", "IV"], hint: "Sprich die Positionen innerlich als 3–1–4–2–3.", explanation: "Die Impulsfolge wurde korrekt reproduziert." },
    { id: 4, title: "Binärlicht", icon: "⊞", difficulty: 2, type: "toggle", instruction: "Schalte alle Zellen ein. Ein Druck kippt die Zelle und ihre direkten Nachbarn.", size: 3, start: [1,0,1, 0,1,0, 1,0,1], answer: [1,1,1, 1,1,1, 1,1,1], hint: "Beginne in der Mitte und arbeite symmetrisch.", explanation: "Alle neun Knoten senden jetzt synchron." },
    { id: 5, title: "Zahlenkern", icon: "∑", difficulty: 3, type: "input", instruction: "Entschlüssle die Regel und ersetze das Fragezeichen.", prompt: ["2 → 6", "4 → 20", "6 → 42", "8 → ?"], answer: "72", placeholder: "?", inputMode: "numeric", hint: "Multipliziere jede Zahl mit ihrem direkten Nachfolger.", explanation: "8 × 9 = 72. Die Regel lautet n × (n + 1)." },
    { id: 6, title: "Neuronaler Pfad", icon: "⌘", difficulty: 3, type: "order", instruction: "Aktiviere die Knoten vom kleinsten zum größten Wert.", values: [13, 2, 21, 8, 5, 34, 3], answer: [2,3,5,8,13,21,34], hint: "Die Werte bilden – sortiert – eine bekannte Wachstumsfolge.", explanation: "2, 3, 5, 8, 13, 21, 34 ist ein Ausschnitt der Fibonacci-Folge." },
    { id: 7, title: "Codebruch", icon: "⌗", difficulty: 4, type: "input", instruction: "A=1, B=2 … Z=26. Welche Zahl ergibt MIND? Addiere alle Buchstabenwerte.", prompt: ["M + I + N + D"], answer: "40", placeholder: "Code", inputMode: "numeric", hint: "M=13, I=9, N=14 und D=4.", explanation: "13 + 9 + 14 + 4 = 40." },
    { id: 8, title: "Gewichtslogik", icon: "⚖", difficulty: 4, type: "choice", instruction: "A ist schwerer als B. C ist leichter als B. D ist schwerer als A. Wer ist am schwersten?", options: ["A", "B", "C", "D"], answer: 3, hint: "Ordne jede Aussage zu einer einzigen Kette.", explanation: "Die Reihenfolge lautet D > A > B > C. D ist am schwersten." },
    { id: 9, title: "Wahrheitsmatrix", icon: "◈", difficulty: 5, type: "choice", instruction: "Genau eine Aussage ist wahr. Wer hat den Kern genommen?", statements: ["AVA: ›Bo war es.‹", "BO: ›Cy war es.‹", "CY: ›Bo lügt.‹"], options: ["Ava", "Bo", "Cy"], answer: 2, hint: "Teste jede Person als Täter. Nur bei einer Möglichkeit bleibt exakt eine Aussage wahr.", explanation: "Wenn Cy der Täter ist, ist nur Bos Aussage wahr. Die beiden anderen sind falsch." },
    { id: 10, title: "Finale Matrix", icon: "✦", difficulty: 5, type: "multi", instruction: "Entschlüssle den dreistelligen Systemcode.", clues: ["682 — eine Ziffer korrekt und richtig platziert", "614 — eine Ziffer korrekt, aber falsch platziert", "206 — zwei Ziffern korrekt, beide falsch platziert", "738 — keine Ziffer korrekt", "780 — eine Ziffer korrekt, aber falsch platziert"], answer: "042", placeholder: "000", inputMode: "numeric", maxLength: 3, hint: "Aus 738 folgt: 7, 3 und 8 kommen nicht vor. Beginne dann mit 780.", explanation: "Der Code ist 042: 0, 4 und 2 erfüllen gemeinsam alle fünf Hinweise." }
  ];

  function isCorrect(puzzle, value) {
    if (puzzle.type === "order") return JSON.stringify(value) === JSON.stringify(puzzle.answer);
    if (puzzle.type === "toggle") return value.every((v, i) => v === puzzle.answer[i]);
    if (puzzle.type === "memory") return JSON.stringify(value) === JSON.stringify(puzzle.sequence);
    return String(value).trim().toLowerCase() === String(puzzle.answer).trim().toLowerCase();
  }

  const api = { puzzles, isCorrect };
  root.MindShiftData = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this);

