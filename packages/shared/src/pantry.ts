import { z } from "zod";

/** Where an item is kept, which affects how long it lasts. */
export const storageLocationSchema = z.enum(["fridge", "freezer", "cupboard"]);
export type StorageLocation = z.infer<typeof storageLocationSchema>;

/** How the item got into the pantry. */
export const itemSourceSchema = z.enum(["manual", "barcode", "receipt"]);
export type ItemSource = z.infer<typeof itemSourceSchema>;

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Expected a date as YYYY-MM-DD");

export const pantryItemSchema = z.object({
  id: z.string().min(1),
  name: z.string().trim().min(1).max(120),
  quantity: z.number().positive().default(1),
  unit: z.string().trim().max(20).optional(),
  category: z.string().trim().max(40).optional(),
  location: storageLocationSchema.default("fridge"),
  source: itemSourceSchema.default("manual"),
  barcode: z.string().trim().max(32).optional(),
  /** Price paid in pence, used later for the "money saved" tracker. */
  pricePence: z.number().int().nonnegative().optional(),
  purchasedOn: isoDate,
  /** Use-by or best-before date. May be an AI estimate until the user confirms it. */
  expiresOn: isoDate,
  expiryIsEstimate: z.boolean().default(false),
});
export type PantryItem = z.infer<typeof pantryItemSchema>;

/** What the app sends when creating an item; the id is assigned on save. */
export const newPantryItemSchema = pantryItemSchema.omit({ id: true });
export type NewPantryItem = z.input<typeof newPantryItemSchema>;

export type ExpiryStatus = "expired" | "today" | "soon" | "fresh";

const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Whole days from `today` until the item expires. Negative once it has expired. */
export function daysUntilExpiry(expiresOn: string, today: Date = new Date()): number {
  const [y, m, d] = expiresOn.split("-").map(Number);
  const expiry = Date.UTC(y, m - 1, d);
  const now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((expiry - now) / MS_PER_DAY);
}

/** Bucket used for colour coding: "soon" means within the next three days. */
export function expiryStatus(expiresOn: string, today: Date = new Date()): ExpiryStatus {
  const days = daysUntilExpiry(expiresOn, today);
  if (days < 0) return "expired";
  if (days === 0) return "today";
  if (days <= 3) return "soon";
  return "fresh";
}
