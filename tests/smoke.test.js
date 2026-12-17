import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import { extractIdentifiers, classifyText, sha256Hex, verifyHashChain } from "../public/triage.js";

if (!globalThis.crypto) {
  globalThis.crypto = webcrypto;
}

// 1. Test identifier extraction
const sample =
  "Pay ₹8,000 to scammer99@ybl within 30 minutes or I leak to @campus_page. Call +91 9876543210. Link: https://example.com/x";
const ids = extractIdentifiers(sample);
assert.deepEqual(ids.upis, ["scammer99@ybl"]);
assert.deepEqual(ids.handles, ["@campus_page"]);
assert.equal(ids.phones.length, 1);
assert.deepEqual(ids.urls, ["https://example.com/x"]);
assert.equal(ids.amounts.length, 1);

// 2. Test smart triage classification
const v1 = classifyText(sample);
assert.equal(v1.category, "sextortion");
assert.equal(v1.paymentInvolved, true);
assert.ok(v1.reasons.length >= 2);

const v2 = classifyText("I am outside your hostel gate right now and will hurt you");
assert.equal(v2.immediateDanger, true);
assert.equal(v2.category, "danger");

const v3 = classifyText("hello how are you");
assert.equal(v3.category, "uncertain");

// 3. Test SHA-256 hash chaining & tamper detection
const ts1 = "2026-12-17T10:00:00.000Z";
const h1 = await sha256Hex(`GENESIS_00000000|${ts1}|WhatsApp|msg one`);
const ts2 = "2026-12-17T10:01:00.000Z";
const h2 = await sha256Hex(`${h1}|${ts2}|WhatsApp|msg two`);

const chain = [
  { timestamp: ts1, source: "WhatsApp", text: "msg one", prevHash: "GENESIS_00000000", itemHash: h1 },
  { timestamp: ts2, source: "WhatsApp", text: "msg two", prevHash: h1, itemHash: h2 },
];
const ok = await verifyHashChain(chain);
assert.equal(ok.valid, true);
assert.equal(ok.count, 2);

const tampered = [{ ...chain[0], text: "edited msg" }, chain[1]];
const bad = await verifyHashChain(tampered);
assert.equal(bad.valid, false);
assert.equal(bad.brokenAt, 1);

console.log("✅ All Kavach smoke tests passed (identifier extraction, triage, SHA-256 chain & tamper check).");
