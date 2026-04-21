# 💊 QuickPharmacy - React Native App

A full-featured pharmacy e-commerce app built with React Native (Expo) and Firebase.

## Features
- 🔐 Firebase Authentication (Login / Signup)
- 🛍️ Product browsing by category (Men, Baby, Women, Medicines)
- 🛒 Cart management
- 💳 Payment flow with order creation
- 📦 Order history tracking

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```
Or with Expo CLI:
```bash
npx expo install firebase @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context
```

### 2. Configure Firebase
Open `firebase.js` and replace the placeholder values with your actual Firebase project credentials:
```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

Get these from: https://console.firebase.google.com → Your Project → Project Settings → Your Apps

### 3. Set Up Firebase Services
In your Firebase console, enable:
- **Authentication** → Email/Password
- **Firestore Database** → Create in test mode

### 4. Add Products to Firestore
In Firestore, create a `products` collection with documents like:
```json
{
  "name": "Paracetamol 500mg",
  "price": "5.99",
  "category": "Medicines",
  "image": "https://your-image-url.com/product.jpg"
}
```

Categories must be one of: `Men`, `Baby`, `Women`, `Medicines`

### 5. Run the App
```bash
npx expo start
```
Then scan the QR code with the Expo Go app on your phone.

## Project Structure
```
QuickPharmacy/
├── App.js                  # Root navigator
├── firebase.js             # Firebase config
├── package.json
├── app.json
├── context/
│   └── CartContext.js      # Global cart state
├── screens/
│   ├── Splash.js
│   ├── Login.js
│   ├── Signup.js
│   ├── Home.js
│   ├── Products.js
│   ├── Cart.js
│   ├── Payment.js
│   └── Orders.js
└── components/
    ├── ProductCard.js
    └── SearchBar.js
```
