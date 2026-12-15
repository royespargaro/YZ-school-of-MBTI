import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

const source = await readFile(new URL('../src/data/mbtiData.ts', import.meta.url), 'utf8');
const matrixBlock = source.match(/export const COMPAT_MATRIX:[\\s\\S]*?= \\[([\\s\\S]*?)\\n\\];/);

test('compatibility matrix contains 16 rows of 16 scores', () => {
  assert.ok(matrixBlock, 'COMPAT_MATRIX export should exist');
  const rows = [...matrixBlock[1].matchAll(/\\[([0-9,\\s]+)\\]/g)]
    .map((match) => match[1].split(',').map((value) => Number(value.trim())));
  assert.equal(rows.length, 16);
  for (const row of rows) assert.equal(row.length, 16);
});

test('compatibility scores are symmetric for every pair', () => {
  assert.ok(matrixBlock, 'COMPAT_MATRIX export should exist');
  const rows = [...matrixBlock[1].matchAll(/\\[([0-9,\\s]+)\\]/g)]
    .map((match) => match[1].split(',').map((value) => Number(value.trim())));
  for (let row = 0; row < rows.length; row += 1) {
    for (let column = 0; column < rows.length; column += 1) {
      assert.equal(rows[row][column], rows[column][row], `matrix[${row}][${column}] must equal its inverse`);
    }
  }
});

test('each type has a stable self-comparison score', () => {
  assert.ok(matrixBlock, 'COMPAT_MATRIX export should exist');
  const rows = [...matrixBlock[1].matchAll(/\\[([0-9,\\s]+)\\]/g)]
    .map((match) => match[1].split(',').map((value) => Number(value.trim())));
  for (let index = 0; index < rows.length; index += 1) {
    assert.equal(rows[index][index], 76);
  }
});
