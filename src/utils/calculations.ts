import { CartItem, BillingSettings } from "../types";

export const generateInvoiceNumber = (invoiceCount: number): string => {
  return `INV-${String(invoiceCount + 1).padStart(4, "0")}`;
};

export const calculateTotals = (
  cartItems: CartItem[],
  discountPercent: number,
  config: BillingSettings,
) => {
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0,
  );
  const discountAmount = subtotal * (discountPercent / 100);
  const taxableAmount = subtotal - discountAmount;

  const taxAmount = config.gstEnabled
    ? taxableAmount * (config.gstPercentage / 100)
    : 0;
  const grandTotal = taxableAmount + taxAmount;

  return { subtotal, discountAmount, taxAmount, grandTotal };
};
