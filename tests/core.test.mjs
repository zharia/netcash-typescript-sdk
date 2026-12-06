import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NetcashContractError,
  NetcashParseError,
  NetcashSdkError,
  NetcashValidationError,
  parseMerchantToken,
  parsePayNowServiceKey,
  parseSoftwareVendorKey,
  parseZARAmount,
} from '../dist/index.js';

test('ZAR amount preserves exact caller text', () => {
  assert.deepEqual(parseZARAmount({ currency: 'ZAR', value: '00012.3400' }), {
    currency: 'ZAR',
    value: '00012.3400',
  });
});

test('ZAR amount rejects unsafe or non-decimal representations', () => {
  for (const value of [12.34, '-1', '+1', '1e2', ' 1', '1 ', '1,25', '.5', '1.']) {
    assert.throws(() => parseZARAmount({ currency: 'ZAR', value }), NetcashValidationError);
  }
});

test('ZAR amount rejects unsupported currency and additional properties', () => {
  assert.throws(() => parseZARAmount({ currency: 'USD', value: '1' }), NetcashValidationError);
  assert.throws(
    () => parseZARAmount({ currency: 'ZAR', value: '1', extra: 'x' }),
    NetcashValidationError,
  );
});

test('credential roles are runtime validated', () => {
  const key = '123456789012345678901234567890123456';
  assert.equal(parsePayNowServiceKey(key), key);
  assert.equal(parseSoftwareVendorKey(key), key);
  assert.equal(parseMerchantToken('merchant-token'), 'merchant-token');
  assert.throws(() => parsePayNowServiceKey('short'), NetcashValidationError);
  assert.throws(() => parseSoftwareVendorKey('short'), NetcashValidationError);
  assert.throws(() => parseMerchantToken(''), NetcashValidationError);
});

test('validation errors do not expose rejected credential values', () => {
  const secret = 'sensitive-secret-value';
  assert.throws(
    () => parsePayNowServiceKey(secret),
    (error) => {
      assert.ok(error instanceof NetcashSdkError);
      assert.ok(error instanceof NetcashValidationError);
      assert.equal(error.message.includes(secret), false);
      assert.deepEqual(error.fieldPaths, ['serviceKey']);
      return true;
    },
  );
});

test('SDK error classes expose stable safe codes', () => {
  assert.equal(new NetcashParseError().code, 'NETCASH_PARSE');
  assert.equal(new NetcashContractError().code, 'NETCASH_CONTRACT');
  assert.equal(new NetcashValidationError(['amount.value']).code, 'NETCASH_VALIDATION');
});
