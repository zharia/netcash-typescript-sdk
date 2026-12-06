import { z } from 'zod';
import { zarAmountSchema, type ZARAmount } from '../../core/amount.js';
import { parseInput } from '../../core/validation.js';
import type { MerchantToken, SoftwareVendorKey } from '../../credentials/credentials.js';

export const SCAN_TO_PAY_ACTION =
  'https://paynow.netcash.co.za/Site/PayNowQR.aspx' as const;

const qrInputSchema = z
  .object({
    merchantToken: z.string().min(1),
    softwareVendorKey: z.string().length(36),
    amount: zarAmountSchema,
    reference: z.string().min(1),
    extra1: z.string().min(1).optional(),
    extra2: z.string().min(1).optional(),
    extra3: z.string().min(1).optional(),
  })
  .strict();

export interface ScanToPayInput {
  readonly merchantToken: MerchantToken;
  readonly softwareVendorKey: SoftwareVendorKey;
  readonly amount: ZARAmount;
  /** Caller must ensure this reference is unique for the invoice. */
  readonly reference: string;
  readonly extra1?: string;
  readonly extra2?: string;
  readonly extra3?: string;
}

/**
 * Build a dynamic Scan to Pay URL. This function performs no network or QR-rendering action.
 */
export function createScanToPayUrl(input: ScanToPayInput): URL {
  const parsed = parseInput(qrInputSchema, input, 'scanToPay');
  const url = new URL(SCAN_TO_PAY_ACTION);

  url.searchParams.set('MerchantToken', parsed.merchantToken);
  url.searchParams.set('M2', parsed.softwareVendorKey);
  url.searchParams.set('Amount', parsed.amount.value);
  url.searchParams.set('P2', parsed.reference);

  if (parsed.extra1 !== undefined) url.searchParams.set('Extra1', parsed.extra1);
  if (parsed.extra2 !== undefined) url.searchParams.set('Extra2', parsed.extra2);
  if (parsed.extra3 !== undefined) url.searchParams.set('Extra3', parsed.extra3);

  return url;
}
