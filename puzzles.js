(function (root) {
  const puzzles = [
    { id: 1, title: "Sequenzsprung", icon: "◌", difficulty: 2, type: "choice", instruction: "Welche Zahl setzt die Folge logisch fort?", prompt: ["2", "6", "12", "20", "30", "?"], options: ["36", "40", "42", "44"], answer: 2, hint: "Die Abstände wachsen jeweils um zwei.", explanation: "Die Abstände sind 4, 6, 8, 10 und 12. Daher folgt 42.", variants: [
      { prompt: ["3", "8", "15", "24", "35", "?"], options: ["46", "48", "50", "52"], answer: 1, hint: "Betrachte die ungeraden Abstände.", explanation: "Die Abstände 5, 7, 9, 11 und 13 führen zu 48." },
      { prompt: ["1", "2", "6", "24", "120", "?"], options: ["240", "360", "600", "720"], answer: 3, hint: "Jeder Schritt multipliziert mit der nächsten ganzen Zahl.", explanation: "×2, ×3, ×4, ×5, ×6 ergibt als Nächstes 720." }
    ] },
    { id: 2, title: "Fremdsignal", icon: "◇", difficulty: 2, type: "choice", instruction: "Ein Element folgt einer anderen Regel. Finde es.", prompt: ["16", "25", "36", "48", "64"], options: ["16", "25", "36", "48", "64"], answer: 3, hint: "Vier Zahlen sind Quadratzahlen.", explanation: "16, 25, 36 und 64 sind Quadratzahlen. 48 ist das Fremdsignal.", variants: [
      { prompt: ["8", "27", "64", "100", "125"], options: ["8", "27", "64", "100", "125"], answer: 3, hint: "Vier Zahlen sind dritte Potenzen.", explanation: "8, 27, 64 und 125 sind Kubikzahlen. 100 nicht." },
      { prompt: ["11", "13", "17", "21", "23"], options: ["11", "13", "17", "21", "23"], answer: 3, hint: "Vier Zahlen haben exakt zwei Teiler.", explanation: "11, 13, 17 und 23 sind Primzahlen. 21 ist durch 3 und 7 teilbar." }
    ] },
    { id: 3, title: "Echokammer", icon: "⌁", difficulty: 2, type: "memory", instruction: "Merke dir den Impuls und wiederhole ihn in derselben Reihenfolge.", sequence: [2, 0, 3, 1, 2], labels: ["I", "II", "III", "IV"], hint: "Sprich die Positionen innerlich als 3–1–4–2–3.", explanation: "Die Impulsfolge wurde korrekt reproduziert." },
    { id: 4, title: "Binärlicht", icon: "⊞", difficulty: 2, type: "toggle", instruction: "Schalte alle Zellen ein. Ein Druck kippt die Zelle und ihre direkten Nachbarn.", size: 3, start: [1,0,1, 0,1,0, 1,0,1], answer: [1,1,1, 1,1,1, 1,1,1], hint: "Beginne in der Mitte und arbeite symmetrisch.", explanation: "Alle neun Knoten senden jetzt synchron." },
    { id: 5, title: "Zahlenkern", icon: "∑", difficulty: 3, type: "input", instruction: "Entschlüssle die Regel und ersetze das Fragezeichen.", prompt: ["2 → 6", "4 → 20", "6 → 42", "8 → ?"], answer: "72", placeholder: "?", inputMode: "numeric", hint: "Multipliziere jede Zahl mit ihrem direkten Nachfolger.", explanation: "8 × 9 = 72. Die Regel lautet n × (n + 1).", variants: [
      { prompt: ["3 → 12", "5 → 30", "7 → 56", "9 → ?"], answer: "90", hint: "Multipliziere mit der nächsthöheren Zahl.", explanation: "9 × 10 = 90." },
      { prompt: ["2 → 5", "4 → 17", "6 → 37", "8 → ?"], answer: "65", hint: "Quadriere die linke Zahl und addiere eins.", explanation: "8² + 1 = 65." }
    ] },
    { id: 6, title: "Neuronaler Pfad", icon: "⌘", difficulty: 3, type: "order", instruction: "Aktiviere die Knoten vom kleinsten zum größten Wert.", values: [13, 2, 21, 8, 5, 34, 3], answer: [2,3,5,8,13,21,34], hint: "Die Werte bilden – sortiert – eine bekannte Wachstumsfolge.", explanation: "2, 3, 5, 8, 13, 21, 34 ist ein Ausschnitt der Fibonacci-Folge." },
    { id: 7, title: "Codebruch", icon: "⌗", difficulty: 4, type: "input", instruction: "A=1, B=2 … Z=26. Addiere alle Buchstabenwerte.", prompt: ["M + I + N + D"], answer: "40", placeholder: "Code", inputMode: "numeric", hint: "M=13, I=9, N=14 und D=4.", explanation: "13 + 9 + 14 + 4 = 40.", variants: [
      { prompt: ["L + O + G + I + C"], answer: "46", hint: "L=12, O=15, G=7, I=9, C=3.", explanation: "12 + 15 + 7 + 9 + 3 = 46." },
      { prompt: ["B + R + A + I + N"], answer: "44", hint: "B=2, R=18, A=1, I=9, N=14.", explanation: "2 + 18 + 1 + 9 + 14 = 44." }
    ] },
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

