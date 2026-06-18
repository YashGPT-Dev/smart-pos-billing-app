import { Invoice } from "../types";

export const getInvoiceCount = (invoices: Invoice[]): number => invoices.length;

export const getTotalRevenue = (invoices: Invoice[]): number => {
  return invoices.reduce((sum, inv) => sum + inv.grandTotal, 0);
};

export const getTodaySales = (invoices: Invoice[]): number => {
  const startOfToday = new Date().setHours(0, 0, 0, 0);
  return invoices
    .filter((inv) => inv.createdAt >= startOfToday)
    .reduce((sum, inv) => sum + inv.grandTotal, 0);
};
