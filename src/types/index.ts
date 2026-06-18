export interface Product {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface StoreSettings {
  storeName: string;
  storeAddress: string;
  phoneNumber: string;
}

export interface BillingSettings {
  gstEnabled: boolean;
  gstPercentage: number;
  currencySymbol: string;
}

export interface ReceiptSettings {
  footerMessage: string;
  autoPrint: boolean;
}

export interface SettingsState {
  store: StoreSettings;
  billing: BillingSettings;
  receipt: ReceiptSettings;
  loading: boolean;
}

export interface Invoice {
  invoiceNumber: string;
  createdAt: number;
  items: CartItem[];
  subtotal: number;
  discountPercentage: number;
  discountAmount: number;
  taxAmount: number;
  grandTotal: number;
  settingsSnapshot: Omit<SettingsState, "loading">;
}
