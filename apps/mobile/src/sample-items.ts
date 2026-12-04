import { pantryItemSchema, type PantryItem } from "@shelflife/shared";

function isoDateFromToday(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

/**
 * Placeholder data so the first screen has something to show.
 * Replaced by the real pantry list in Step 4.
 */
export function getSampleItems(): PantryItem[] {
  const purchasedOn = isoDateFromToday(-3);
  return [
    { id: "1", name: "Chicken breast fillets", quantity: 2, expiresOn: isoDateFromToday(0), purchasedOn },
    { id: "2", name: "Semi-skimmed milk", quantity: 2, unit: "litres", expiresOn: isoDateFromToday(2), purchasedOn },
    { id: "3", name: "Baby spinach", quantity: 1, unit: "bag", expiresOn: isoDateFromToday(-1), purchasedOn },
    { id: "4", name: "Cheddar cheese", quantity: 350, unit: "g", expiresOn: isoDateFromToday(21), purchasedOn },
    { id: "5", name: "Baked beans", quantity: 4, unit: "tins", location: "cupboard", expiresOn: isoDateFromToday(400), purchasedOn },
  ].map((item) => pantryItemSchema.parse(item));
}
