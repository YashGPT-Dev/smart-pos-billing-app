export const formatCurrency = (
  amount: number,
  symbol: string = "₹",
): string => {
  return `${symbol}${amount.toFixed(2)}`;
};

export const formatDate = (timestamp: number): string => {
  return new Date(timestamp).toLocaleString();
};
