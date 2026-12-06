import type {
  MerchantToken,
  PayNowServiceKey,
  SoftwareVendorKey,
  ZARAmount,
} from '../src/index.js';

type Assert<T extends true> = T;
type IsAssignable<From, To> = [From] extends [To] ? true : false;

export type CredentialRolesAreDistinct = Assert<
  IsAssignable<PayNowServiceKey, SoftwareVendorKey> extends false
    ? IsAssignable<PayNowServiceKey, MerchantToken> extends false
      ? IsAssignable<SoftwareVendorKey, MerchantToken> extends false
        ? true
        : false
      : false
    : false
>;

export type ZARAmountRequiresDecimalText = Assert<
  IsAssignable<number, ZARAmount['value']> extends false ? true : false
>;

export type ZARAmountCurrencyIsLiteralZAR = Assert<
  IsAssignable<'ZAR', ZARAmount['currency']>
>;
