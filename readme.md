# Smart POS Billing App

A modern Point of Sale (POS) Billing Application built using React Native, TypeScript, Redux Toolkit, React Navigation, and AsyncStorage.

## Features

### Billing Module

- Add products to cart
- Increase or decrease quantity
- Remove products from cart
- Apply discounts
- GST/Tax calculation
- Real-time subtotal and grand total calculation

### Receipt Preview

- Store information
- Invoice number
- Date & time
- Product list with quantities
- GST details
- Grand total
- Custom footer message

### Settings Module

Store Settings:

- Store Name
- Store Address
- Phone Number

Billing Settings:

- GST Enable/Disable
- GST Percentage
- Currency Symbol

Receipt Settings:

- Footer Message
- Auto Print Toggle

### Billing History

- Persistent invoice storage
- Invoice details view
- Receipt regeneration
- Historical billing records

## Tech Stack

- React Native
- Expo
- TypeScript
- Redux Toolkit
- React Redux
- React Navigation
- AsyncStorage

## Project Structure

```text
src/
├── components/
├── hooks/
├── navigation/
├── screens/
├── store/
│   └── slices/
├── types/
└── utils/
```

## State Management

### Billing Slice

Handles:

- Cart items
- Quantity management
- Discounts
- Bill calculations

### Settings Slice

Handles:

- Store configuration
- GST settings
- Receipt preferences

### Invoice Slice

Handles:

- Invoice history
- Current invoice
- Invoice persistence

### Product Slice

Handles:

- Product catalog

## Local Persistence

Data is stored locally using AsyncStorage:

- Settings
- Invoice History

## Installation

```bash
git clone <repository-url>

cd smart-pos-billing-app

npm install

npx expo start
```

## Screens

- Billing Screen
- Receipt Preview Screen
- Billing History Screen
- Settings Screen

## Future Improvements

- PDF Receipt Export
- Bluetooth Printer Integration
- Product Search
- Sales Analytics Dashboard
- Dark Mode Support

## Author

Yash Gupta

```

```
