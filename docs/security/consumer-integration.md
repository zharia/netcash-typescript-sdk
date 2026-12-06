# Consumer Integration Guidance

**Status:** Guidance for the current pre-release P0 API. This document does not certify a merchant integration as production-safe.

The SDK provides pure transformations. The consuming application owns HTTP ingress/egress, browser rendering, persistence, callback trust, payment-state policy and operational controls.

## 1. Checkout form

Create the descriptor on a trusted server using purpose-specific credentials:

```ts
import {
  createPayNowCheckoutForm,
  parsePayNowServiceKey,
  parseSoftwareVendorKey,
  parseZARAmount,
} from 'netcash-typescript-sdk';

const checkout = createPayNowCheckoutForm({
  serviceKey: parsePayNowServiceKey(config.payNowServiceKey),
  softwareVendorKey: parseSoftwareVendorKey(config.softwareVendorKey),
  reference: order.publicReference,
  description: 'Order payment',
  amount: parseZARAmount({ currency: 'ZAR', value: '125.00' }),
});
```

The returned descriptor contains the Pay Now service key because Netcash requires it in the payer's browser form POST. It is therefore **sensitive output, not a server-only secret after rendering**.

- Construct the descriptor on the server; do not place credentials in a static frontend bundle.
- Render the form using framework/template APIs that HTML-escape attribute values. Do not concatenate untrusted values into raw HTML.
- Submit only to the fixed action returned by the SDK; do not permit caller-controlled form destinations.
- Do not put the service key or complete form payload in URLs, logs, traces, analytics, error reports or browser storage.
- Use HTTPS throughout the merchant application.
- Keep the merchant reference unique according to the merchant's own order model.
- A generated form means only that a payment instruction was prepared. It does not mean the payer submitted it or that payment succeeded.

## 2. Scan to Pay

`createScanToPayUrl` returns a URL for the documented Netcash endpoint. Render that URL as a QR code in the consumer application. QR generation is not payment confirmation. Keep MerchantToken and Software Vendor Key in server-side configuration; do not expose them in application logs or unrelated telemetry. The QR URL itself contains query parameters and should be treated as sensitive operational data.

## 3. Notify endpoint

The parser accepts raw form-urlencoded text or `URLSearchParams`. It is deliberately a syntax parser, not an authenticator:

```ts
import { parsePayNowNotification } from 'netcash-typescript-sdk';

const parsed = parsePayNowNotification(rawFormBody);

// Persist the raw request under a strict retention policy and parsed pairs
// only after applying your own size, content-type and privacy controls.
// Do not mark an order paid merely because parsing succeeded.
```

Before parsing, the consumer's HTTP adapter should:

1. Require HTTPS and the expected HTTP method.
2. Require the provider-documented form-urlencoded content type; reject unexpected media types.
3. Enforce a small, explicit request-body byte limit before decoding.
4. Apply request timeouts and platform-level connection/rate controls.
5. Reject malformed encodings safely and avoid echoing request content in errors.
6. Preserve duplicate keys and unknown fields; do not collapse the payload into a last-value-wins object.
7. Store a durable receipt before acknowledging, using a design appropriate to the merchant's availability and replay requirements.
8. Apply idempotent merchant processing, but do not infer Netcash's delivery guarantee from that local control.

**Critical:** Public Netcash documentation reviewed for this SDK does not establish a callback signature/MAC, shared-secret verification scheme or equivalent authenticity control. Do not invent one. Until Netcash supplies an authoritative mechanism and it is verified, parsed Notify content is untrusted input and must not independently trigger fulfilment or a paid-state transition. If no provider verification mechanism exists, the merchant needs a separately assessed compensating evidence process before relying on callbacks.

## 4. Browser returns and payment state

Treat Accept, Decline and Redirect browser flows as user-experience signals, not authoritative evidence of settlement. Delayed payment methods may complete asynchronously. Do not fulfil goods/services based solely on a browser redirect, a generated QR URL or successful parsing of a notification.

## 5. Timeouts and retries

Do not blindly retry a financial initiation after an ambiguous timeout or connection loss. The payer may have reached Netcash even if the merchant did not receive a response. Surface the outcome as unknown/pending and follow a provider-confirmed lookup or operational recovery process. The current SDK intentionally implements no automatic retries or payment lookup.

## 6. Credentials and data minimisation

- Keep Pay Now service key, Software Vendor Key and MerchantToken distinct.
- Load them from a secret manager or protected server configuration.
- Never commit credentials or use real credentials in fixtures.
- Redact credentials and payer data from logs and observability systems.
- Do not collect card PAN/CVV; the P0 checkout is Netcash-hosted.
- Set retention and access controls for raw callback bodies and payer metadata.

## 7. Test Mode

Netcash Test Mode is configured in the merchant's NetConnector settings. The SDK cannot enable, disable or verify that remote setting. Follow the [sandbox evidence plan](sandbox-evidence-plan.md) and record merchant-side configuration evidence without committing secrets.
