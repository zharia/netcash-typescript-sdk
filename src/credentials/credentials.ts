import { z } from "zod";
import { parseInput } from "../core/validation.js";

declare const payNowServiceKeyBrand: unique symbol;
declare const softwareVendorKeyBrand: unique symbol;
declare const merchantTokenBrand: unique symbol;

export type PayNowServiceKey = string & {
  readonly [payNowServiceKeyBrand]: true;
};
export type SoftwareVendorKey = string & {
  readonly [softwareVendorKeyBrand]: true;
};
export type MerchantToken = string & {
  readonly [merchantTokenBrand]: true;
};

const documented36CharacterKey = z.string().length(36);
const nonEmptyMerchantToken = z.string().min(1);

export function parsePayNowServiceKey(input: unknown): PayNowServiceKey {
  return parseInput(
    documented36CharacterKey,
    input,
    "serviceKey",
  ) as PayNowServiceKey;
}

export function parseSoftwareVendorKey(input: unknown): SoftwareVendorKey {
  return parseInput(
    documented36CharacterKey,
    input,
    "softwareVendorKey",
  ) as SoftwareVendorKey;
}

/** Netcash calls this a GUID but does not define its accepted textual grammar. */
export function parseMerchantToken(input: unknown): MerchantToken {
  return parseInput(
    nonEmptyMerchantToken,
    input,
    "merchantToken",
  ) as MerchantToken;
}
