import assert from "node:assert/strict";
import { test } from "node:test";
import { daysUntilExpiry, expiryStatus, pantryItemSchema } from "./pantry.ts";

const today = new Date(2026, 11, 4); // 4 December 2026

test("pantryItemSchema applies defaults", () => {
  const item = pantryItemSchema.parse({
    id: "1",
    name: "  Semi-skimmed milk ",
    purchasedOn: "2026-12-01",
    expiresOn: "2026-12-08",
  });
  assert.equal(item.name, "Semi-skimmed milk");
  assert.equal(item.quantity, 1);
  assert.equal(item.location, "fridge");
  assert.equal(item.source, "manual");
  assert.equal(item.expiryIsEstimate, false);
});

test("pantryItemSchema rejects a badly formatted date", () => {
  const result = pantryItemSchema.safeParse({
    id: "1",
    name: "Milk",
    purchasedOn: "01/12/2026",
    expiresOn: "2026-12-08",
  });
  assert.equal(result.success, false);
});

test("daysUntilExpiry counts whole days", () => {
  assert.equal(daysUntilExpiry("2026-12-08", today), 4);
  assert.equal(daysUntilExpiry("2026-12-04", today), 0);
  assert.equal(daysUntilExpiry("2026-12-01", today), -3);
});

test("expiryStatus buckets items", () => {
  assert.equal(expiryStatus("2026-12-01", today), "expired");
  assert.equal(expiryStatus("2026-12-04", today), "today");
  assert.equal(expiryStatus("2026-12-07", today), "soon");
  assert.equal(expiryStatus("2026-12-08", today), "fresh");
});
