import { NetcashParseError } from '../core/errors.js';

export type PayNowNotificationPair = readonly [name: string, value: string];

export interface ParsedPayNowNotification {
  /** Ordered name/value pairs; duplicate names and unknown fields are retained. */
  readonly pairs: readonly PayNowNotificationPair[];
}

function decodeFormComponent(value: string): string {
  try {
    return decodeURIComponent(value.replace(/\+/g, ' '));
  } catch {
    throw new NetcashParseError();
  }
}

function parseFormBody(body: string): PayNowNotificationPair[] {
  if (body.length === 0) return [];

  const pairs: PayNowNotificationPair[] = [];
  for (const segment of body.split('&')) {
    if (segment.length === 0) continue;

    const separator = segment.indexOf('=');
    const rawName = separator === -1 ? segment : segment.slice(0, separator);
    const rawValue = separator === -1 ? '' : segment.slice(separator + 1);
    const pair = Object.freeze([
      decodeFormComponent(rawName),
      decodeFormComponent(rawValue),
    ] as const);
    pairs.push(pair);
  }

  return pairs;
}

/**
 * Parse form-urlencoded syntax without authenticating or interpreting provider status fields.
 * The result is untrusted input and must not directly drive fulfilment or payment state.
 */
export function parsePayNowNotification(
  input: string | URLSearchParams,
): ParsedPayNowNotification {
  let pairs: PayNowNotificationPair[];

  if (typeof input === 'string') {
    pairs = parseFormBody(input);
  } else if (input instanceof URLSearchParams) {
    pairs = Array.from(input.entries(), ([name, value]) =>
      Object.freeze([name, value] as const),
    );
  } else {
    throw new NetcashParseError();
  }

  return Object.freeze({ pairs: Object.freeze(pairs) });
}
