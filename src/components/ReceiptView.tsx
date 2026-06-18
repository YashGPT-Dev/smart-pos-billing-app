import React from "react";
import { StyleSheet, Text, View, Platform } from "react-native";
import { Invoice } from "../types";
import { formatDate } from "../utils/formatters";

interface Props {
  invoice: Invoice;
}

export const ReceiptView: React.FC<Props> = ({ invoice }) => {
  const { store, billing, receipt } = invoice.settingsSnapshot;
  const sym = billing.currencySymbol;

  return (
    <View style={styles.container}>
      <Text style={styles.monoText}>================================</Text>
      <Text style={[styles.monoText, styles.centerText, styles.bold]}>
        {store.storeName.toUpperCase()}
      </Text>
      <Text style={[styles.monoText, styles.centerText]}>
        {store.storeAddress}
      </Text>
      <Text style={[styles.monoText, styles.centerText]}>
        Tel: {store.phoneNumber}
      </Text>
      <Text style={styles.monoText}>================================</Text>

      <Text style={styles.monoText}>Invoice : {invoice.invoiceNumber}</Text>
      {/* Resolved Error 1: Using the safe formatted Unix timestamp */}
      <Text style={styles.monoText}>
        Date : {formatDate(invoice.createdAt)}
      </Text>
      <Text style={styles.monoText}>--------------------------------</Text>

      {/* Resolved Error 2: Completely removed the loose string text syntax */}
      {invoice.items.map((item) => {
        const cleanName =
          item.product.name.length > 14
            ? item.product.name.substring(0, 14)
            : item.product.name.padEnd(14, " ");

        return (
          <View key={item.product.id} style={styles.row}>
            <Text style={styles.monoText}>
              {cleanName} {item.quantity.toString().padStart(2, " ")} x{" "}
              {item.product.price.toString().padEnd(5, " ")}
            </Text>
            <Text style={styles.monoText}>
              {(item.quantity * item.product.price).toString().padStart(6, " ")}
            </Text>
          </View>
        );
      })}

      <Text style={styles.monoText}>--------------------------------</Text>
      <View style={styles.row}>
        <Text style={styles.monoText}>Subtotal</Text>
        <Text style={styles.monoText}>
          {sym}
          {invoice.subtotal.toFixed(2)}
        </Text>
      </View>

      {invoice.discountAmount > 0 && (
        <View style={styles.row}>
          <Text style={styles.monoText}>Discount</Text>
          <Text style={styles.monoText}>
            -{sym}
            {invoice.discountAmount.toFixed(2)}
          </Text>
        </View>
      )}

      {billing.gstEnabled && (
        <View style={styles.row}>
          <Text style={styles.monoText}>GST ({billing.gstPercentage}%)</Text>
          <Text style={styles.monoText}>
            {sym}
            {invoice.taxAmount.toFixed(2)}
          </Text>
        </View>
      )}

      <View style={styles.row}>
        <Text style={[styles.monoText, styles.bold]}>Total</Text>
        <Text style={[styles.monoText, styles.bold]}>
          {sym}
          {invoice.grandTotal.toFixed(2)}
        </Text>
      </View>

      <Text style={styles.monoText}>================================</Text>
      <Text style={[styles.monoText, styles.centerText]}>
        {receipt.footerMessage}
      </Text>
      <Text style={styles.monoText}>================================</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF",
    padding: 16,
    width: 340,
    alignSelf: "center",
    borderColor: "#CCC",
    borderWidth: 1,
  },
  monoText: {
    // Resolved Android Issue: Adaptive font stacking fallback
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
    fontSize: 13,
    lineHeight: 18,
    color: "#000",
  },
  centerText: { textAlign: "center" },
  bold: { fontWeight: "bold" },
  row: { flexDirection: "row", justifyContent: "space-between" },
});
