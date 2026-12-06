import test from 'node:test';
import assert from 'node:assert/strict';
import {
  NetcashValidationError,
  createPayNowCheckoutForm,
  parsePayNowServiceKey,
  parseSoftwareVendorKey,
  parseZARAmount,
} from '../dist/index.js';

const serviceKey = parsePayNowServiceKey('123456789012345678901234567890123456');
const softwareVendorKey = parseSoftwareVendorKey('abcdefghijklmnopqrstuvwxyz1234567890');

const baseInput = {
  serviceKey,
  softwareVendorKey,
  merchantReference: 'ORDER-2026-0001',
  description: 'Synthetic checkout test',
  amount: parseZARAmount({ currency: 'ZAR', value: '0005.00' }),
};

test('creates the documented hosted form without submitting it', () => {
  const form = createPayNowCheckoutForm(baseInput);

  assert.equal(form.action, 'https://paynow.netcash.co.za/site/paynow.aspx');
  assert.equal(form.method, 'POST');
  assert.equal(form.target, '_top');
  assert.equal(form.encodingType, 'application/x-www-form-urlencoded');
  assert.deepEqual(form.fields, {
    M1: serviceKey,
    M2: softwareVendorKey,
    p2: 'ORDER-2026-0001',
    p3: 'Synthetic checkout test',
    p4: '0005.00',
    Budget: 'Y',
    submit: 'PAY',
  });
  assert.equal(Object.hasOwn(form.fields, 'm1'), false);
  assert.equal(Object.hasOwn(form.fields, 'm2'), false);
  assert.equal(Object.isFrozen(form), true);
  assert.equal(Object.isFrozen(form.fields), true);
});

test('maps only the supported optional fields', () => {
  const form = createPayNowCheckoutForm({
    ...baseInput,
    extra1: 'invoice-1',
    extra2: 'customer-2',
    extra3: 'campaign-3',
    payerEmail: 'payer@example.test',
    payerMobile: '0821234567',
  });

  assert.deepEqual(
    {
      m4: form.fields.m4,
      m5: form.fields.m5,
      m6: form.fields.m6,
      m9: form.fields.m9,
      m11: form.fields.m11,
    },
    {
      m4: 'invoice-1',
      m5: 'customer-2',
      m6: 'campaign-3',
      m9: 'payer@example.test',
      m11: '0821234567',
    },
  );
  assert.equal(Object.hasOwn(form.fields, 'm10'), false);
  assert.equal(Object.hasOwn(form.fields, 'm14'), false);
  assert.equal(Object.hasOwn(form.fields, 'm15'), false);
});

test('rejects invalid references, descriptions and optional fields', () => {
  assert.throws(
    () => createPayNowCheckoutForm({ ...baseInput, merchantReference: '' }),
    NetcashValidationError,
  );
  assert.throws(
    () => createPayNowCheckoutForm({ ...baseInput, merchantReference: 'x'.repeat(26) }),
    NetcashValidationError,
  );
  assert.throws(
    () => createPayNowCheckoutForm({ ...baseInput, description: 'x'.repeat(51) }),
    NetcashValidationError,
  );
  assert.throws(
    () => createPayNowCheckoutForm({ ...baseInput, payerMobile: '082123456' }),
    NetcashValidationError,
  );
  assert.throws(
    () => createPayNowCheckoutForm({ ...baseInput, extra1: 'x'.repeat(1000) }),
    NetcashValidationError,
  );
});

test('rejects floating-point money at the checkout boundary', () => {
  assert.throws(
    () =>
      createPayNowCheckoutForm({
        ...baseInput,
        amount: { currency: 'ZAR', value: 5 },
      }),
    NetcashValidationError,
  );
});

test('validation errors do not disclose credential values', () => {
  assert.throws(
    () => createPayNowCheckoutForm({ ...baseInput, serviceKey: 'private-secret' }),
    (error) => {
      assert.ok(error instanceof NetcashValidationError);
      assert.equal(error.message.includes('private-secret'), false);
      return true;
    },
  );
});
