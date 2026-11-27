# 🌍 TravelGo - Android Mobile App (Travel, Event & Ticket Booking)

A **frontend-only, 100% offline-ready** Android mobile web application for booking travel packages, weekend getaways, concerts, and event tickets.

---

## 📱 Mobile-First Android UI
- **Fixed Android Mobile Viewport**: Restricts width to modern Android mobile dimensions (`412px`, Google Pixel / Samsung Galaxy style) even when viewed on wide desktop monitors.
- **Android Device Frame**: Features physical phone bezels, punch-hole front camera, speaker slit, status bar, and bottom navigation gesture pill.
- **Android Material Design 3 (M3)**: Built with official M3 color tokens, elevation shadows, bottom sheets, ripple feedback, toast/snackbar notifications, and rounded chips.
- **Status Bar Integration**: Real-time updating clock, 5G signal indicator, Wi-Fi icon, and battery percentage.

---

## ⚡ 100% Offline Architecture (Zero Internet Required)
- **No Internet Required**: Works seamlessly without any active internet connection.
- **No External CDNs or Web Fonts**: All typography uses native Android system font stacks (`Roboto`, `-apple-system`, `sans-serif`).
- **No External Image Dependencies**: All trip and event graphics are rendered using custom, embedded vector SVG illustrations (Beach Sunsets, Snowy Alpine Peaks, Festival Laser Stages, Japanese Temples, Desert Caravans, and Roman Colosseum).
- **No Backend / No Firebase / No APIs**: All data persistence, user sessions, role permissions, and booking transactions are managed via `localStorage`.

---

## 🚀 Key Features

### 1. Authentication & Role Management
- **User Registration**: Register new accounts with Name, Email, Phone, Password, and Role selection.
- **User Login**: Validates credentials against `localStorage` user database.
- **Admin Login with Role Flag**: Administrators have `role: "admin"` set in `localStorage`.
- **Pre-seeded Accounts**:
  - **Demo User**: `user@travel.com` | Password: `user`
  - **Demo Admin**: `admin@travel.com` | Password: `admin`
- **Instant Role Switcher**: Use the toolbar button (**"🔄 Switch Role"**) to instantly toggle between Traveler and Admin mode without re-typing credentials.

### 2. Home Screen
- Android top status bar with real-time clock.
- Personalized greeting showing user name and role badge (`USER` / `ADMIN`).
- Instant destination and keyword search bar.
- Category chips rail: *All, Beach, Mountain, Festival, Cultural, Adventure, City Tour*.
- **Featured Experiences Carousel**: Horizontal cards with "Popular" badges and pricing.
- **Trending Destinations**: Quick preview list with ratings and "View Details" action.

### 3. Explore & Catalog Screen
- Filter by experience type (*Trips* vs. *Ticketed Events*).
- Filter by price brackets (*Under $300*, *$300 - $600*, *$600+*).
- Sort by *Featured*, *Price: Low to High*, *Price: High to Low*, or *Highest Rated*.
- Real-time search with clear button and empty-state handler.

### 4. Detail Screen
- Hero vector artwork banner with favorite wishlist heart toggle and share simulation.
- Trip metadata: Category, rating, review counts, location, duration, and group size.
- **Interactive Tabs**:
  - **Overview**: Full narrative description and key highlights checklist.
  - **Itinerary**: Day-by-day interactive timeline with stage dots.
  - **Inclusions**: Comprehensive list of what's included and excluded.
- **Fixed Bottom Booking Bar**: Displays base price per person with "Book Now" CTA.

### 5. Booking Screen
- Primary passenger form pre-filled with active user details (Name, Email, Phone).
- Travel departure / event date picker (restricted to today or future dates).
- **Person Stepper**: `[- 1 +]` counter to easily select passenger count.
- **Experience Add-ons**:
  - *Comprehensive Travel Insurance (+$25)*
  - *VIP Priority Fast-Track Pass (+$50)*
  - *Private Airport Transfer (+$30)*
- **Live Price Breakdown**:
  - Base Package (`count` × `price`)
  - Selected Add-ons
  - Taxes & Service Fees (8%)
  - **Total Payable Amount**

### 6. Dummy Payment Screen (With Strict Amount Validation)
- Highlights the exact total amount due.
- Payment method switcher:
  - 💳 **Credit / Debit Card**: Cardholder Name, 16-digit Card Number, Expiry, CVV.
  - 📱 **UPI / QR Code**: Interactive simulated QR code scanner and UPI ID input.
  - 🏦 **NetBanking**: Bank selector.
- **Validation Requirement**:
  - The screen includes an **"Amount Validation Required"** input field where the user must confirm the exact payable amount.
  - If the entered amount does not match the required total (or is left blank), a prominent validation alert appears, and the payment is rejected.
  - An **"Exact Fill"** helper button is provided for quick testing.
- Processing spinner animation with offline transaction finalization.

### 7. Booking Success Screen
- Animated success checkmark badge.
- **Digital Boarding Pass / Ticket**:
  - Unique Booking Reference ID (e.g., `#BK-829104`).
  - Trip title, location, primary traveler name, date, and passenger count.
  - Payment summary and confirmed badge.
  - Offline vector QR code representation.
- Direct navigation buttons to view ticket in "My Bookings" or return to Home.

### 8. My Bookings Screen
- View all bookings created by the logged-in user.
- Filter by *All*, *Confirmed*, and *Cancelled*.
- **View Pass**: Opens a full-screen digital boarding pass modal.
- **Cancel Booking**: Allows user to cancel with confirmation, immediately updating status to `Cancelled` in `localStorage`.

### 9. Admin Dashboard
- **KPI Metrics**:
  - Total Revenue ($ USD)
  - Total Bookings
  - Active Trips in Catalog
  - Total Registered Users
- **Sub-Management Tabs**:
  - **Trips & Events**: View catalog, edit any trip, delete trips, and **"+ Add New Trip"** via a Material bottom sheet modal.
  - **All Bookings**: Review bookings from all users with passenger contacts and a status dropdown (*Confirmed*, *Completed*, *Cancelled*).
  - **Users Directory**: View registered user profiles, contact numbers, and assigned role flags.
- **Reset to Default**: One-click restore button to reload initial seed data.

---

## 📂 Project Structure

```
travelAG/
│
├── index.html           # Main single-page application & Android mobile frame
├── README.md            # App documentation & guide
│
├── css/
│   └── style.css        # Material Design 3 styles, mobile viewport & device shell
│
└── js/
    ├── data.js          # Seed trips, dummy users, offline SVG artwork generator
    ├── storage.js       # LocalStorage CRUD persistence layer & role checks
    └── app.js           # SPA router, UI event listeners & payment validator
```

---

## 🏃 How to Run the App

Because this is a **100% frontend-only app with zero build steps and zero internet dependencies**, you can run it in multiple ways:

### Option 1: Direct File Open (Easiest)
Simply double-click `index.html` in your file explorer, or right-click `index.html` and choose **"Open with Chrome / Edge / Firefox"**.

### Option 2: Run a Local Static Server
In PowerShell / Command Prompt inside this directory:
```powershell
python -m http.server 8080
```
Then navigate to:
```
http://localhost:8080
```

---

## 🔑 Pre-Configured Test Credentials

| Role | Email | Password | Purpose |
| :--- | :--- | :--- | :--- |
| **User (Traveler)** | `user@travel.com` | `user` | Browse, book trips, validate payments, view personal passes |
| **Admin** | `admin@travel.com` | `admin` | Add/edit/delete trips, manage all bookings, view users |

*(You can also register brand new user or admin accounts anytime from the Account screen!)*
