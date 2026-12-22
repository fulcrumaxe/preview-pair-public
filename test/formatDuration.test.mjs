import { test } from 'node:test';
import assert from 'node:assert';
import { formatDuration } from '../src/formatDuration.mjs';

test('formatDuration(0) returns "0s"', () => {
  assert.strictEqual(formatDuration(0), '0s');
});

test('formatDuration(59) returns "59s"', () => {
  assert.strictEqual(formatDuration(59), '59s');
});

test('formatDuration(59.9) returns "59s" (fraction rounded down)', () => {
  assert.strictEqual(formatDuration(59.9), '59s');
});

test('formatDuration(60) returns "1m 0s"', () => {
  assert.strictEqual(formatDuration(60), '1m 0s');
});

test('formatDuration(3661) returns "1h 1m 1s"', () => {
  assert.strictEqual(formatDuration(3661), '1h 1m 1s');
});

test('formatDuration(-1) throws RangeError', () => {
  assert.throws(() => formatDuration(-1), RangeError);
});

test('formatDuration(NaN) throws RangeError', () => {
  assert.throws(() => formatDuration(NaN), RangeError);
});

test('formatDuration(Infinity) throws RangeError', () => {
  assert.throws(() => formatDuration(Infinity), RangeError);
});

test('formatDuration("60") (a non-number) throws RangeError', () => {
  assert.throws(() => formatDuration('60'), RangeError);
});
