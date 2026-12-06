import test from 'node:test';
import assert from 'node:assert/strict';
import { NetcashParseError, parsePayNowNotification } from '../dist/index.js';

test('preserves order, duplicate keys and unknown provider fields', () => {
  const parsed = parsePayNowNotification(
    'Method=4&Method=8&Unknown=a%26b&TransactionAccepted=true&Amount=10.00',
  );

  assert.deepEqual(parsed.pairs, [
    ['Method', '4'],
    ['Method', '8'],
    ['Unknown', 'a&b'],
    ['TransactionAccepted', 'true'],
    ['Amount', '10.00'],
  ]);
});

test('applies form-urlencoded plus and percent decoding without coercion', () => {
  const parsed = parsePayNowNotification('Reference=INV+1%2B2&Reason=a%3Db%26c');

  assert.deepEqual(parsed.pairs, [
    ['Reference', 'INV 1+2'],
    ['Reason', 'a=b&c'],
  ]);
  assert.equal(typeof parsed.pairs[0][1], 'string');
});

test('preserves duplicate keys from URLSearchParams input', () => {
  const params = new URLSearchParams();
  params.append('Method', '4');
  params.append('Method', '8');
  params.append('Unknown', 'value');

  const parsed = parsePayNowNotification(params);

  assert.deepEqual(parsed.pairs, [
    ['Method', '4'],
    ['Method', '8'],
    ['Unknown', 'value'],
  ]);
});

test('rejects malformed percent escapes and invalid UTF-8', () => {
  assert.throws(() => parsePayNowNotification('Reference=%'), NetcashParseError);
  assert.throws(() => parsePayNowNotification('Reference=%E0%A4%A'), NetcashParseError);
});

test('accepts empty bodies and fields without an equals sign', () => {
  assert.deepEqual(parsePayNowNotification('').pairs, []);
  assert.deepEqual(parsePayNowNotification('Flag&Empty=').pairs, [
    ['Flag', ''],
    ['Empty', ''],
  ]);
});

test('freezes the parsed representation and does not expose raw input in errors', () => {
  const parsed = parsePayNowNotification('Reference=ORDER-1');

  assert.equal(Object.isFrozen(parsed), true);
  assert.equal(Object.isFrozen(parsed.pairs), true);
  assert.equal(Object.isFrozen(parsed.pairs[0]), true);

  const sensitive = 'private-secret-payload%';
  assert.throws(
    () => parsePayNowNotification(sensitive),
    (error) => {
      assert.ok(error instanceof NetcashParseError);
      assert.equal(error.message.includes(sensitive), false);
      return true;
    },
  );
});

test('rejects values outside the declared input types at runtime', () => {
  assert.throws(() => parsePayNowNotification(null), NetcashParseError);
});
