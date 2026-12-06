import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NetcashValidationError,
  createScanToPayUrl,
  parseMerchantToken,
  parseSoftwareVendorKey,
  parseZARAmount,
} from '../dist/index.js';

const merchantToken = parseMerchantToken('merchant-token-placeholder');
const softwareVendorKey = parseSoftwareVendorKey('abcdefghijklmnopqrstuvwxyz1234567890');

const baseInput = {
  merchantToken,
  softwareVendorKey,
  amount: parseZARAmount({ currency: 'ZAR', value: '0005.00' }),
  reference: 'INVOICE-0001',
};

test('creates a dynamic Scan to Pay URL with documented parameter casing', () => {
  const url = createScanToPayUrl(baseInput);

  assert.ok(url instanceof URL);
  assert.equal(url.origin, 'https://paynow.netcash.co.za');
  assert.equal(url.pathname, '/Site/PayNowQR.aspx');
  assert.deepEqual([...url.searchParams.keys()], ['MerchantToken', 'M2', 'Amount', 'P2']);
  assert.equal(url.searchParams.get('MerchantToken'), merchantToken);
  assert.equal(url.searchParams.get('M2'), softwareVendorKey);
  assert.equal(url.searchParams.get('Amount'), '0005.00');
  assert.equal(url.searchParams.get('P2'), 'INVOICE-0001');
  assert.equal(url.searchParams.has('m1'), false);
  assert.equal(url.searchParams.has('ServiceKey'), false);
});

test('encodes reserved and non-ASCII query values without losing data', () => {
  const input = {
    ...baseInput,
    reference: 'INV 1+2&50% café',
    extra1: 'register & lane=1',
    extra2: 'plus+percent%',
    extra3: '東京',
  };
  const url = createScanToPayUrl(input);

  assert.equal(url.searchParams.get('P2'), input.reference);
  assert.equal(url.searchParams.get('Extra1'), input.extra1);
  assert.equal(url.searchParams.get('Extra2'), input.extra2);
  assert.equal(url.searchParams.get('Extra3'), input.extra3);
  assert.deepEqual([...url.searchParams.keys()], [
    'MerchantToken',
    'M2',
    'Amount',
    'P2',
    'Extra1',
    'Extra2',
    'Extra3',
  ]);
});

test('omits absent optional fields', () => {
  const url = createScanToPayUrl(baseInput);

  assert.equal(url.searchParams.has('Extra1'), false);
  assert.equal(url.searchParams.has('Extra2'), false);
  assert.equal(url.searchParams.has('Extra3'), false);
});

test('rejects missing credentials, amount and reference', () => {
  assert.throws(
    () => createScanToPayUrl({ ...baseInput, merchantToken: '' }),
    NetcashValidationError,
  );
  assert.throws(
    () => createScanToPayUrl({ ...baseInput, softwareVendorKey: 'short' }),
    NetcashValidationError,
  );
  assert.throws(
    () => createScanToPayUrl({ ...baseInput, amount: { currency: 'ZAR', value: 5 } }),
    NetcashValidationError,
  );
  assert.throws(
    () => createScanToPayUrl({ ...baseInput, reference: '' }),
    NetcashValidationError,
  );
});

test('rejects unsupported properties rather than silently accepting them', () => {
  assert.throws(
    () => createScanToPayUrl({ ...baseInput, serviceKey: 'not-a-qr-credential' }),
    NetcashValidationError,
  );
});
