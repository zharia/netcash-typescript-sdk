import type {
  MerchantToken,
  PayNowServiceKey,
  SoftwareVendorKey,
  ZARAmount,
} from '../src/index.js';

declare const serviceKey: PayNowServiceKey;
declare const softwareVendorKey: SoftwareVendorKey;
declare const merchantToken: MerchantToken;

function acceptsServiceKey(_value: PayNowServiceKey): void {}
function acceptsSoftwareVendorKey(_value: SoftwareVendorKey): void {}
function acceptsMerchantToken(_value: MerchantToken): void {}

acceptsServiceKey(serviceKey);
acceptsSoftwareVendorKey(softwareVendorKey);
acceptsMerchantToken(merchantToken);

// @ts-expect-error Pay Now service keys and SVKs are distinct credential roles.
acceptsServiceKey(softwareVendorKey);
// @ts-expect-error Merchant Tokens are not Pay Now service keys.
acceptsServiceKey(merchantToken);
// @ts-expect-error A Pay Now service key is not an SVK.
acceptsSoftwareVendorKey(serviceKey);

const validAmount: ZARAmount = { currency: 'ZAR', value: '123.45' };
void validAmount;

// @ts-expect-error Monetary values are represented as decimal strings, never numbers.
const invalidAmount: ZARAmount = { currency: 'ZAR', value: 123.45 };
void invalidAmount;
