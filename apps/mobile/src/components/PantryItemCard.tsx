import { Text, View } from "react-native";

import { daysUntilExpiry, expiryStatus, type ExpiryStatus, type PantryItem } from "@shelflife/shared";

const badgeStyles: Record<ExpiryStatus, { container: string; text: string }> = {
  expired: { container: "bg-red-100", text: "text-red-800" },
  today: { container: "bg-orange-100", text: "text-orange-800" },
  soon: { container: "bg-amber-100", text: "text-amber-800" },
  fresh: { container: "bg-brand-light", text: "text-brand-dark" },
};

function expiryLabel(days: number): string {
  if (days < 0) return days === -1 ? "Expired yesterday" : `Expired ${-days} days ago`;
  if (days === 0) return "Use today";
  if (days === 1) return "1 day left";
  return `${days} days left`;
}

export function PantryItemCard({ item }: { item: PantryItem }) {
  const days = daysUntilExpiry(item.expiresOn);
  const badge = badgeStyles[expiryStatus(item.expiresOn)];

  return (
    <View className="mb-3 flex-row items-center justify-between rounded-xl bg-white p-4 shadow-sm">
      <View className="flex-1 pr-3">
        <Text className="text-base font-semibold text-slate-900">{item.name}</Text>
        <Text className="mt-1 text-sm capitalize text-slate-500">
          {item.quantity}
          {item.unit ? ` ${item.unit}` : ""} · {item.location}
        </Text>
      </View>
      <View className={`rounded-full px-3 py-1 ${badge.container}`}>
        <Text className={`text-xs font-semibold ${badge.text}`}>{expiryLabel(days)}</Text>
      </View>
    </View>
  );
}
