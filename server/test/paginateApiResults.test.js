import test from 'node:test';
import assert from 'node:assert/strict';
import { paginateApiResults } from '../src/utils/paginateApiResults.js';

test('follows CricketData offsets until totalRows is reached', async () => {
  const offsets = [];
  const rows = await paginateApiResults(async (offset) => {
    offsets.push(offset);
    return {
      data: Array.from({ length: offset === 0 ? 25 : 4 }, (_, index) => offset + index),
      info: { totalRows: 29 }
    };
  });

  assert.deepEqual(offsets, [0, 25]);
  assert.equal(rows.length, 29);
});

test('stops at the configured page limit', async () => {
  const offsets = [];
  const rows = await paginateApiResults(async (offset) => {
    offsets.push(offset);
    return {
      data: Array.from({ length: 25 }, (_, index) => offset + index),
      info: { totalRows: 1000 }
    };
  }, { maxPages: 3 });

  assert.deepEqual(offsets, [0, 25, 50]);
  assert.equal(rows.length, 75);
});

test('stops when the API returns an empty page', async () => {
  const offsets = [];
  const rows = await paginateApiResults(async (offset) => {
    offsets.push(offset);
    return { data: [], info: { totalRows: 0 } };
  });

  assert.deepEqual(offsets, [0]);
  assert.deepEqual(rows, []);
});
