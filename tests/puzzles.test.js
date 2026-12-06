const test = require("node:test");
const assert = require("node:assert/strict");
const { puzzles, isCorrect } = require("../puzzles.js");

test("contains exactly ten unique, progressively numbered puzzles", () => {
  assert.equal(puzzles.length, 10);
  assert.deepEqual(puzzles.map(p => p.id), [1,2,3,4,5,6,7,8,9,10]);
  assert.equal(new Set(puzzles.map(p => p.title)).size, 10);
});

test("every puzzle has player-facing help and resolution text", () => {
  for (const puzzle of puzzles) {
    assert.ok(puzzle.instruction.length > 10);
    assert.ok(puzzle.hint.length > 10);
    assert.ok(puzzle.explanation.length > 10);
    assert.ok(puzzle.difficulty >= 1 && puzzle.difficulty <= 5);
  }
});

test("all canonical answers are accepted", () => {
  for (const puzzle of puzzles) assert.equal(isCorrect(puzzle, puzzle.answer ?? puzzle.sequence), true, puzzle.title);
});

test("representative wrong answers are rejected", () => {
  const wrong = [0, 0, [0], [0,0,0,0,0,0,0,0,0], "71", [34,21,13,8,5,3,2], "41", 0, 0, "420"];
  puzzles.forEach((puzzle, index) => assert.equal(isCorrect(puzzle, wrong[index]), false, puzzle.title));
});

test("difficulty increases across the campaign", () => {
  for (let i = 1; i < puzzles.length; i++) assert.ok(puzzles[i].difficulty >= puzzles[i - 1].difficulty);
});

