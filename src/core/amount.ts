import { z } from "zod";
import { parseInput } from "./validation.js";

/** Lexical grammar only; Netcash precision and range constraints remain unresolved. */
export const decimalAmountSchema = z.string().regex(/^\d+(?:\.\d+)?$/);
export const zarAmountSchema = z
  .object({
    currency: z.literal("ZAR"),
    value: decimalAmountSchema,
  })
  .strict();

export interface ZARAmount {
  readonly currency: "ZAR";
  readonly value: string;
}

export function parseZARAmount(input: unknown): ZARAmount {
  const parsed = parseInput(zarAmountSchema, input, "amount");
  return Object.freeze({ currency: parsed.currency, value: parsed.value });
}
