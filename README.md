# SalonBook – Client

SalonBook is a salon appointment booking platform where customers can explore salon services, book appointments, manage their bookings, and make online payments. Administrators can manage salon services, appointments, and users through a dedicated admin dashboard.

This repository contains the frontend of the SalonBook application, built with Next.js and React.

## ✨ Important Features

- **User Authentication**
  - Sign up and sign in using Better Auth.
  - Google authentication.
  - Role-based access for customers and administrators.

- **Home Page**
  - Attractive landing page.
  - Featured salon services.
  - Service browsing and details.

- **Customer Dashboard**
  - View customer dashboard.
  - Manage personal profile information.
  - View appointments.
  - Pay for confirmed appointments using Stripe Checkout.

- **Admin Dashboard**
  - Manage salon services.
  - Add and update services.
  - Manage customer appointments.
  - Manage users.
  - Block and unblock users.
  - View transactions.

- **Profile Management**
  - Update name.
  - Update profile image using an image URL.
  - Update phone number.
  - View account email and role.

- **Payment System**
  - Stripe Checkout integration.
  - Payment success and cancellation pages.
  - Payment status updates through the backend webhook.

- **User Experience**
  - Responsive design.
  - Toast notifications for success and error messages.
  - Loading states and interactive UI components.

## 🛠️ Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React
- Better Auth
- Stripe
- React Hot Toast

## 📦 Installation Instructions

### 1. Clone the repository

```bash
git clone <CLIENT_REPOSITORY_URL>
```

### 2. Navigate to the project folder

```bash
cd salon-Book-Client
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the root directory.

Add the required environment variables:

```env
NEXT_PUBLIC_API_URL= https://salon-book-server-iota.vercel.app
NEXT_PUBLIC_BETTER_AUTH_URL= https://salon-book-server-ukmr.vercel.app 
```

Fill in the appropriate local backend and Better Auth URLs.

### 5. Run the project locally

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

## 🔐 Required Environment Variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_API_URL` | Backend API base URL |
| `NEXT_PUBLIC_BETTER_AUTH_URL` | Better Auth frontend base URL |
| `NEXT_PUBLIC_IMGBB_API_KEY` | ImgBB API key for uploading salon service images |

## 🌐 Live Website

**Live Website:** https://salon-book-server-ukmr.vercel.app

## 🔗 Repository Links

- **Client Repository:** (https://github.com/nujhattarannum/Salon-Book-client)
- **Server Repository:** (https://github.com/nujhattarannum/Salon-Book-Server)

