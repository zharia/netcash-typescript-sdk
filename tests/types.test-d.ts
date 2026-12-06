import type {
  MerchantToken,
  PayNowServiceKey,
  SoftwareVendorKey,
  ZARAmount,
} from '../src/index.js';

type Assert<T extends true> = T;
type IsAssignable<From, To> = [From] extends [To] ? true : false;
type NotAssignable<From, To> = IsAssignable<From, To> extends false
  ? true
  : false;

export type PayNowKeyDiffersFromSoftwareVendorKey = Assert<
  NotAssignable<PayNowServiceKey, SoftwareVendorKey>
>;
export type PayNowKeyDiffersFromMerchantToken = Assert<
  NotAssignable<PayNowServiceKey, MerchantToken>
>;
export type SoftwareVendorKeyDiffersFromMerchantToken = Assert<
  NotAssignable<SoftwareVendorKey, MerchantToken>
>;
export type ZARAmountRequiresDecimalText = Assert<
  NotAssignable<number, ZARAmount['value']>
>;
export type ZARAmountCurrencyIsLiteralZAR = Assert<
  IsAssignable<'ZAR', ZARAmount['currency']>
>;
