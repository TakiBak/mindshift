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

test("the Binärlicht board has at least one valid solution", () => {
  const puzzle = puzzles.find(p => p.type === "toggle");
  let solved = false;
  for (let mask = 0; mask < 2 ** 9 && !solved; mask++) {
    const board = [...puzzle.start];
    for (let index = 0; index < 9; index++) {
      if (!((mask >> index) & 1)) continue;
      const row = Math.floor(index / 3), col = index % 3;
      for (const [r, c] of [[row,col],[row-1,col],[row+1,col],[row,col-1],[row,col+1]]) {
        if (r >= 0 && r < 3 && c >= 0 && c < 3) board[r * 3 + c] ^= 1;
      }
    }
    solved = isCorrect(puzzle, board);
  }
  assert.equal(solved, true);
});

test("all rotating puzzle variants have valid answers and help text", () => {
  const rotating = puzzles.filter(p => p.variants?.length);
  assert.ok(rotating.length >= 4);
  for (const puzzle of rotating) {
    for (const variant of puzzle.variants) {
      const resolved = { ...puzzle, ...variant };
      assert.equal(isCorrect(resolved, variant.answer), true);
      assert.ok(variant.hint.length > 10);
      assert.ok(variant.explanation.length > 5);
    }
  }
});

