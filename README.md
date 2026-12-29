# Finance Pro

A simple expense tracker for Android. Your budget is a tank of water that drains as you spend.

![Home, Expenses and the dark theme](docs/screens.png)

Everything you add stays on your phone. There is no account and no server.

## ⬇️ Download for Android

[![Download the APK](https://img.shields.io/badge/Download-Android_APK-0B7285?style=for-the-badge&logo=android&logoColor=white)](https://github.com/psshrijith/financeapp/releases/latest/download/finance-pro.apk)

Needs Android 7 or newer. The file is about 113 MB.

1. Tap the button on your phone to download `finance-pro.apk`.
2. Open the file. If Android asks, allow your browser to install apps. It asks because the app is not from the Play Store.
3. Tap **Install**.

To update later, install the new APK over the old one. Your data stays. Older versions are on the [Releases page](https://github.com/psshrijith/financeapp/releases).

---

## 📱 Features

### 1. 💧 Home
- **Budget tank**: Shows what is left of this month's budget. The water drops each time you spend.
- **Spent**: Your totals for the last 7 days, this month and this year, side by side.
- **Recent days**: A day with several transactions is one line. Tap it to see them all.
- **A finance quote**: A new one each time you open the app.

---

### 2. 📊 Expenses
- **Any period**: Move between months, or choose a whole year or all time.
- **Chart**: Touch a bar to read its amount.
- **Budget**: What is left this month, and an option to move unspent money.
- **By category and by day**: See where the money went, and open any day.

---

### 3. 💎 Net Worth & Asset Tracking (`Net Worth`)
- **Total Net Worth Summary**: Combines liquid accounts, long-term investments, and reserves into a unified net worth total.
- **Asset Allocation Breakdown**:
  - **Liquid Cash & Savings**: Everyday operating and bank account balances.
  - **Fixed Deposits & Mutual Funds**: Growth investments and long-term funds.
  - **Emergency Reserve**: Allocated reserve funds.

---

### 4. 🏷️ Custom Category Management (`More` ➔ `Manage Categories`)
- **Pre-Loaded Categories**: Default category structures (e.g. `Food`, `Bills`, `Groceries`, `Rent`, `Transport`, `Travels`, `Savings`).
- **Add Custom Category**: Enter category title and pick a custom emoji.
- **Delete Category**: Remove unwanted categories with one tap.
- **App-Wide Propagation**: Custom categories automatically update transaction creation forms, category selectors, and expense analytics breakdowns.

---

### 5. 📂 Backup File Import (`More`)
- **Device Document Import**: Built-in file picker (`expo-document-picker`) to import transactions from a `.json` file. It shows how many it found and asks before replacing yours.
- **Demo Data Toggle**: Switch demo mode on/off to preview sample data or test clean app states.

---

### 6. ➕ Add, Edit and Delete Transactions
- **Quick Record Entry**: Record new Income or Expense entries with an amount, category, date and optional note.
- **Edit or delete**: Tap any transaction to see it, then choose Edit or Delete.
- **Add button**: In the middle of the bottom bar on every screen.

---

### 7. 🎨 Mobile Design System
- **Colors**: Choose Light, Dark or Black, and one of ten colors in Settings. All colors live in `src/constants/palette.ts`.
- **Bottom bar**: Home, Expenses, Add, Net worth and Settings. It sits below the content and never covers it.
- **App icon**: The source is `assets/images/icon.svg`. The PNG files are made from it.

---

## 🚀 Running the App Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (LTS recommended) and `npm`
- For physical device testing: **Expo Go** app installed from the [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent) or [Apple App Store](https://apps.apple.com/app/expo-go/id982107779)
- For emulator/simulator testing: Android Studio (with an Android Virtual Device configured) or Xcode (macOS only)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npx expo start
```
*(or run `npm start`)*

### 3. Open on Your Device or Emulator
Once Metro bundler starts, choose your preferred target:

- **Physical Phone (Expo Go)**:
  - Connect your phone to the same Wi-Fi network as your computer.
  - **Android**: Scan the terminal's QR code within the Expo Go app.
  - **iOS**: Scan the QR code with your default Camera app.
  - *Tip*: If Wi-Fi firewalls block local connections, start with `npx expo start --tunnel`.
- **Android Emulator**: Press <kbd>a</kbd> in the terminal (or run `npx expo start --android`).
- **iOS Simulator** *(macOS only)*: Press <kbd>i</kbd> in the terminal (or run `npx expo start --ios`).
- **Web Browser**: Press <kbd>w</kbd> in the terminal (or run `npx expo start --web`).

### Useful Commands
- **Clear Metro cache**:
  ```bash
  npx expo start -c
  ```
- **Typecheck code**:
  ```bash
  npx tsc --noEmit
  ```

---

## 🤖 Generating the Android App

This project is configured with **EAS (Expo Application Services)** and Expo Continuous Native Generation (CNG). You can generate the Android application via cloud builds (recommended) or locally on your machine.

### Method 1: Cloud Build with EAS (Recommended)

Cloud builds do not require local Android SDK, Java, or Android Studio setup.

1. **Log in to your Expo account**:
   ```bash
   npx eas-cli@latest login
   ```

2. **Generate an Installable APK (for testing or direct sharing)**:
   The `preview` profile in `eas.json` is pre-configured to output a standalone `.apk` file:
   ```bash
   npx eas-cli@latest build --platform android --profile preview
   ```
   Once the cloud build finishes, EAS provides a direct download link and QR code to install the APK on any Android phone.

3. **Generate a Production Android App Bundle (.aab)** *(for Google Play Store)*:
   ```bash
   npx eas-cli@latest build --platform android --profile production
   ```

4. **Generate a Development Build APK** *(includes custom native code & debug tools)*:
   ```bash
   npx eas-cli@latest build --platform android --profile development
   ```

---

### Method 2: Local Android Build

If you have Android Studio, JDK 17+, and the Android SDK configured locally:

#### Option A: Local Build via EAS CLI
Run EAS build on your machine without waiting in the cloud build queue:
```bash
npx eas-cli@latest build --platform android --profile preview --local
```

#### Option B: Generate Native Project and Build with Gradle
You can generate the native `android/` directory using Expo CNG and assemble the APK directly:

1. **Prebuild the native Android project**:
   ```bash
   npx expo prebuild --platform android
   ```

2. **Assemble the release APK with Gradle**:
   ```bash
   cd android && ./gradlew assembleRelease
   ```
   The built APK will be located at:
   ```text
   android/app/build/outputs/apk/release/app-release.apk
   ```

> [!NOTE]
> The `android/` directory is automatically generated by Expo Continuous Native Generation (CNG). Do not manually edit files inside `android/`—native configurations should always be managed through `app.json` and config plugins.
