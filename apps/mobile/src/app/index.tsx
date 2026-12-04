import { FlatList, Text, View } from "react-native";

import { PantryItemCard } from "@/components/PantryItemCard";
import { getSampleItems } from "@/sample-items";
import { daysUntilExpiry } from "@shelflife/shared";

export default function PantryScreen() {
  const items = getSampleItems().sort(
    (a, b) => daysUntilExpiry(a.expiresOn) - daysUntilExpiry(b.expiresOn),
  );

  return (
    <View className="flex-1 bg-slate-100">
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        contentContainerClassName="p-4"
        ListHeaderComponent={
          <View className="mb-4">
            <Text className="text-2xl font-bold text-slate-900">Your pantry</Text>
            <Text className="mt-1 text-sm text-slate-500">
              Sample items for now. Sorted by what needs using first.
            </Text>
          </View>
        }
        renderItem={({ item }) => <PantryItemCard item={item} />}
      />
    </View>
  );
}
