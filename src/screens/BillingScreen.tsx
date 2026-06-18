import React from "react";
import { View, Text, Button, FlatList } from "react-native";

import { useAppDispatch } from "../hooks/storeHooks";
import { addToCart } from "../store/slices/billingSlice";

const products = [
  { id: "1", name: "Coffee", price: 50 },
  { id: "2", name: "Tea", price: 20 },
];

export default function BillingScreen() {
  const dispatch = useAppDispatch();

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text>Products</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Button
            title={`${item.name} ₹${item.price}`}
            onPress={() => dispatch(addToCart(item))}
          />
        )}
      />
    </View>
  );
}
