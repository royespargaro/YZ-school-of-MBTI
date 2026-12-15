import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('../src/data/mbtiData.ts', import.meta.url), 'utf8');
const start = source.indexOf('export const COMPAT_MATRIX');
const end = source.indexOf('\\n];', start);
const matrixSource = source.slice(start, end);
const rows = matrixSource
  .split('\\n')
  .filter((line) => line.trim().startsWith('['))
  .map((line) => (line.match(/[0-9]+/g) ?? []).map(Number));

test('compatibility matrix contains 16 rows of 16 scores', () => {
  assert.notEqual(start, -1, 'COMPAT_MATRIX export should exist');
  assert.notEqual(end, -1, 'COMPAT_MATRIX array should close');
  assert.equal(rows.length, 16);
  for (const row of rows) assert.equal(row.length, 16);
});

test('compatibility scores are symmetric for every pair', () => {
  for (let row = 0; row < rows.length; row += 1) {
    for (let column = 0; column < rows.length; column += 1) {
      assert.equal(rows[row][column], rows[column][row], `matrix[${row}][${column}] must equal its inverse`);
    }
  }
});

test('each type has a stable self-comparison score', () => {
  for (let index = 0; index < rows.length; index += 1) {
    assert.equal(rows[index][index], 76);
  }
});
