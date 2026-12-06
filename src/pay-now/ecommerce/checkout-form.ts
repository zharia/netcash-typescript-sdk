import { z } from 'zod';
import { zarAmountSchema, type ZARAmount } from '../../core/amount.js';
import { parseInput } from '../../core/validation.js';
import type { PayNowServiceKey, SoftwareVendorKey } from '../../credentials/credentials.js';

export const PAY_NOW_ECOMMERCE_ACTION = 'https://paynow.netcash.co.za/site/paynow.aspx' as const;

const requiredText = (maximum: number) =>
  z
    .string()
    .min(1)
    .refine((value) => Array.from(value).length <= maximum);

const optionalText = (maximum: number) =>
  z
    .string()
    .min(1)
    .refine((value) => Array.from(value).length <= maximum)
    .optional();

const checkoutInputSchema = z
  .object({
    serviceKey: z.string().length(36),
    softwareVendorKey: z.string().length(36),
    merchantReference: requiredText(25),
    description: requiredText(50),
    amount: zarAmountSchema,
    extra1: optionalText(999),
    extra2: optionalText(50),
    extra3: optionalText(50),
    payerEmail: optionalText(100),
    payerMobile: z
      .string()
      .regex(/^\d{10}$/)
      .optional(),
  })
  .strict();

export interface PayNowCheckoutInput {
  readonly serviceKey: PayNowServiceKey;
  readonly softwareVendorKey: SoftwareVendorKey;
  /** Caller must ensure this reference is unique and used only once. */
  readonly merchantReference: string;
  readonly description: string;
  readonly amount: ZARAmount;
  readonly extra1?: string;
  readonly extra2?: string;
  readonly extra3?: string;
  readonly payerEmail?: string;
  readonly payerMobile?: string;
}

export interface HostedCheckoutForm {
  readonly action: typeof PAY_NOW_ECOMMERCE_ACTION;
  readonly method: 'POST';
  readonly target: '_top';
  readonly encodingType: 'application/x-www-form-urlencoded';
  /**
   * Includes the Pay Now service key because Netcash requires it in the browser POST.
   * Treat these fields as sensitive output; do not log or put them in application bundles.
   */
  readonly fields: Readonly<Record<string, string>>;
}

/**
 * Prepare a Netcash-hosted checkout form. This function performs no network or browser action.
 */
export function createPayNowCheckoutForm(
  input: PayNowCheckoutInput,
): HostedCheckoutForm {
  const parsed = parseInput(checkoutInputSchema, input, 'checkout');
  const fields: Record<string, string> = {
    M1: parsed.serviceKey,
    M2: parsed.softwareVendorKey,
    p2: parsed.merchantReference,
    p3: parsed.description,
    p4: parsed.amount.value,
    Budget: 'Y',
    submit: 'PAY',
  };

  if (parsed.extra1 !== undefined) fields.m4 = parsed.extra1;
  if (parsed.extra2 !== undefined) fields.m5 = parsed.extra2;
  if (parsed.extra3 !== undefined) fields.m6 = parsed.extra3;
  if (parsed.payerEmail !== undefined) fields.m9 = parsed.payerEmail;
  if (parsed.payerMobile !== undefined) fields.m11 = parsed.payerMobile;

  return Object.freeze({
    action: PAY_NOW_ECOMMERCE_ACTION,
    method: 'POST',
    target: '_top',
    encodingType: 'application/x-www-form-urlencoded',
    fields: Object.freeze(fields),
  });
}
