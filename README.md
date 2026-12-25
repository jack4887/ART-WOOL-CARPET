<div align="center">

# Art Wool Carpet — Luxury E-Commerce & ERP Platform

**Full-stack luxury hand-knotted carpet storefront and multi-module ERP management system built with React 19, TypeScript, Express, Tailwind CSS 4, and MySQL.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=000)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=fff)
![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?logo=vite&logoColor=fff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?logo=tailwindcss&logoColor=fff)
![Express](https://img.shields.io/badge/Express-4.21-000000?logo=express&logoColor=fff)
![MySQL](https://img.shields.io/badge/MySQL-8.0%20%2F%20MariaDB-4479A1?logo=mysql&logoColor=fff)
![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
  - [Customer Storefront](#customer-storefront)
  - [Admin ERP Portal](#admin-erp-portal)
  - [Payments, Webhooks & VAT Settlements](#payments-webhooks--vat-settlements)
  - [MySQL Integration & Fallback Engine](#mysql-integration--fallback-engine)
- [Screenshots & Diagrams](#screenshots--diagrams)
  - [Screenshot Slots](#screenshot-slots)
  - [System Architecture](#system-architecture)
  - [Database ER Diagram](#database-er-diagram)
- [Tech Stack](#tech-stack)
- [Installation & Local Setup](#installation--local-setup)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Admin ERP Demo Access](#admin-erp-demo-access)
- [MySQL Database Schema](#mysql-database-schema)
- [REST API Reference](#rest-api-reference)
- [Project Structure](#project-structure)
- [Production Build & Deployment](#production-build--deployment)
- [License](#license)
- [Support](#support)

---

## Overview

**Art Wool Carpet** (developed for **Art Wool Carpet LLC / Migdigit IT Solution**, Dubai) combines a luxury e-commerce storefront for hand-knotted Persian, Turkish, Silk, Vintage, Modern, Wool, and Outdoor carpets with a complete back-office ERP suite in a single application.

It supports:
- Multi-language storefront (**English**, **Arabic** with RTL support, and **Urdu**)
- Multi-currency conversion (**AED**, **USD**, **SAR**, **EUR**, **GBP**)
- Custom carpet sizing & RFQ quote requests
- Multi-warehouse inventory tracking and B2B wholesale groups
- UAE VAT (5%) tax receipts and invoice management
- Live MySQL 8.0 / MariaDB 10.5+ connection testing, SQL schema/seed export, and an automatic in-memory fallback engine when MySQL is unavailable

---

## Key Features

### Customer Storefront

- **Editorial Home Landing Page** — Full-bleed `HeroSlider`, `FrontPageFeaturedPanels` (Collections, best sellers, new arrivals, rug styles), `RugAreasSection`, `RugColorsSection`, `BlogsSection`, `GoogleReviewsSection`, `TrustAndGuarantee`, and `RecentlyViewedSection`.
- **Dedicated Search & Catalog Page** — Sticky left filter sidebar (mobile slide-over drawer) supporting keyword search, category, room area dimensions (`runner`, `2x3`, `3x5`, `4x6`, `5x7`, `6x9`, `8x10`, `9x12`, `10x14`), color palette, weaving method (`Handmade`, `Hand-Knotted`, `Hand-Tufted`, `Machine-Made`, `Flat-Weave`), material (`Wool`, `Silk`, `Viscose`, `Cotton`, `Polypropylene`), max base price slider, in-stock toggle, and sorting.
- **Rich Carpet Detail View** — Full product page (`CarpetDetailPage`) with specifications, pile/thickness/knot density, size multiplier pricing, WhatsApp message builder, and customer reviews (`CustomerReview`).
- **Interactive Modals & Tools**
  - **Room Visualizer** (`RoomVisualizerModal`) — Preview rugs inside room environments.
  - **Side-by-Side Comparison** (`ComparisonModal`) — Compare carpet specs, materials, and pricing.
  - **Custom Carpet / Bespoke Quote** (`CustomCarpetModal`) — Submit custom dimensions, shape, material, color palette, and project type (Villa, Hotel, Mosque, Office, Residential).
  - **Order Tracking** (`OrderTrackingModal`) — Track order fulfillment stages.
  - **Wishlist** (`WishlistModal`) — Save favorite rugs.
  - **Care Guide & Documentation Book** (`CareGuideModal`, `DocumentationBookModal`).
  - **Wholesale Portal** (`WholesalePortalModal`) — B2B trade access.
- **Cart & Checkout** — Slide-out `CartDrawer` plus both `OnPageCheckout` and `CheckoutModal` supporting Credit Card, Apple Pay, Bank Transfer (Emirates NBD UAE details), and Cash on Delivery.
- **Informational Pages** — `AboutUsPage`, `ContactUsPage`, and `HelpFaqPage` (with modal variants available).
- **Skeleton Loaders & Responsive Design** — `ProductSkeletonLoader` and mobile-first layouts across breakpoints.

### Admin ERP Portal

Role-aware ERP portal (`Super Admin`, `General Manager`, `Warehouse Staff`, `Sales Staff`, `Accountant`) with 13 integrated modules:

| Module | Component | Capabilities |
| :--- | :--- | :--- |
| **Dashboard** | `AdminDashboard` | Executive KPIs, revenue & sales charts (`recharts`), operational overview |
| **Carpet Catalog** | `ProductManager` / `AdvancedCarpetModal` | Create, edit, and delete carpets, SKUs, barcodes, size multipliers, pricing, and specs |
| **Category Manager** | `TaxonomyManager` | Manage hierarchical product categories & slugs |
| **Brand & Looms Manager** | `TaxonomyManager` | Manage carpet brands, artisan origins, and loom metadata |
| **Relational Database** | `TaxonomyManager` / `MySqlExportModal` | View schema relationships, test MySQL connections, and export DDL / seed SQL dumps |
| **Multi-Warehouse** | `InventoryManager` | Track stock across warehouses, capacities, and stock transfers |
| **Orders & Invoices** | `OrderManager` | Order pipeline from `Order Received` to `Delivered`, status updates, and PDF/invoice workflows (`jspdf`) |
| **Tax Receipts & VAT** | `ReceiptsManager` | UAE 5% VAT tax receipts with TRN tracking and receipt numbering |
| **B2B RFQ Quotes** | `QuotationManager` | Review custom carpet quote requests, pricing, and production statuses |
| **Wholesale Groups** | `CustomerManager` | Retail, Wholesale, VIP, and Corporate customer groups with discounts and credit limits |
| **Payment & Accounts** | `PaymentGatewayManager` | Configure Stripe UAE, Telr, Ziina, Bank Transfer, and COD settings; inspect webhooks & settlements |
| **Website CMS & Banners** | `WebsiteCmsManager` | Manage hero slides, announcements, hotline/WhatsApp details, and showroom settings |
| **Audit Trail Logs** | `AuditLogsView` | Timestamped audit trail of admin actions, roles, and details |

### Payments, Webhooks & VAT Settlements

- Configurable gateways: **Stripe UAE** (Apple Pay & Google Pay toggles), **Telr**, **Ziina**, **Emirates NBD Bank Transfer**, and **Cash on Delivery**.
- Simulated **3DS2 / frictionless / decline** payment processing via `/api/orders/process-payment`.
- Automatic **gateway fee** (`2.9% + AED 1.00`), **5% UAE VAT**, and **net payout** calculation.
- Live **webhook event logger** (`/api/webhooks/logs`) and event dispatcher (`/api/webhooks/simulate`).
- Aggregated **settlement ledger** summary (`/api/settlements/ledger`).

### MySQL Integration & Fallback Engine

- Uses `mysql2/promise` on the Express server (`server.ts`) to connect to MySQL 8.0 / MariaDB 10.5+.
- Includes an automatic **in-memory fallback engine** so the entire storefront, ERP portal, APIs, and checkout flows run smoothly out of the box even before configuring a live MySQL instance.
- Built-in **MySQL Connection Tester** (`POST /api/mysql/test-connection`) and **one-click SQL Schema & Seed Dump Exporter** (`src/data/mysqlExporter.ts` / `MySqlExportModal`).

---

## Screenshots & Diagrams

### Screenshot Slots

Add captured screenshots into `docs/screenshots/` and replace or uncomment the Markdown image rows below when publishing to GitHub:

| View | Suggested Filename | Description |
| :--- | :--- | :--- |
| Storefront Home | `docs/screenshots/01-home-hero.png` | Hero slider, header navigation, and featured collections |
| Catalog & Filters | `docs/screenshots/02-catalog-filters.png` | Dedicated search page with sticky filter sidebar and grid |
| Product Detail & Visualizer | `docs/screenshots/03-product-detail.png` | Carpet specifications, room size selector, and room visualizer |
| Checkout Flow | `docs/screenshots/04-checkout.png` | On-page checkout with payment methods and 5% VAT breakdown |
| Admin ERP Dashboard | `docs/screenshots/05-admin-dashboard.png` | Light-theme ERP dashboard with KPIs and analytics charts |
| Inventory & Orders | `docs/screenshots/06-admin-orders.png` | Multi-warehouse inventory, order lifecycle, and VAT receipts |
| Payment & MySQL Settings | `docs/screenshots/07-payment-mysql.png` | Payment gateway manager, webhook logs, and MySQL exporter |

<!--
Uncomment after adding images to docs/screenshots/:

![Storefront Home](docs/screenshots/01-home-hero.png)
![Catalog & Filters](docs/screenshots/02-catalog-filters.png)
![Product Detail](docs/screenshots/03-product-detail.png)
![Checkout Flow](docs/screenshots/04-checkout.png)
![Admin ERP Dashboard](docs/screenshots/05-admin-dashboard.png)
![Inventory & Orders](docs/screenshots/06-admin-orders.png)
![Payment & MySQL Settings](docs/screenshots/07-payment-mysql.png)
-->

### System Architecture

```mermaid
flowchart LR
  User[Customer / Admin Browser] --> UI[React 19 + Vite SPA]
  UI --> SC[StoreContext & AdminContext]
  UI -->|REST /api/*| Server[Express Server :3000]
  Server -->|mysql2/promise| MySQL[(MySQL 8.0 / MariaDB)]
  Server -.->|Automatic Fallback| Mem[(In-Memory Store)]
  Server --> WH[Webhook Logs & Settlement Ledger]
```

### Database ER Diagram

```mermaid
erDiagram
  categories ||--o{ categories : parent_id
  products ||--|{ product_sizes : has
  warehouses ||--o{ inventory : stores
  products ||--o{ inventory : stocked_as
  customers ||--o{ orders : places
  orders ||--|{ order_items : contains
  products ||--o{ order_items : referenced_in

  categories {
    varchar id PK
    varchar name
    varchar slug UK
    varchar parent_id
  }
  products {
    varchar id PK
    varchar sku UK
    varchar barcode UK
    varchar name
    varchar brand
    varchar collection
    varchar category
    decimal base_price_aed
    enum status
  }
  product_sizes {
    varchar id PK
    varchar product_id FK
    varchar label
    decimal width_feet
    decimal length_feet
    decimal price_multiplier
  }
  warehouses {
    varchar id PK
    varchar code UK
    varchar name
    varchar city
  }
  inventory {
    int id PK
    varchar warehouse_id FK
    varchar product_id FK
    varchar size_id
    int stock_qty
  }
  customers {
    varchar id PK
    varchar email UK
    enum customer_group
    int discount_percentage
    decimal total_spent_aed
  }
  orders {
    varchar id PK
    varchar order_number UK
    varchar customer_id
    enum payment_status
    enum order_status
    decimal total_aed
  }
  order_items {
    int id PK
    varchar order_id FK
    varchar product_id FK
    varchar size_label
    int quantity
    decimal unit_price_aed
  }
```

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, TypeScript 5.8, Vite 6.2 |
| **Styling & Motion** | Tailwind CSS 4.1 (`@tailwindcss/vite`), Motion 12, Lucide React |
| **Data Visualization & PDF** | Recharts 3.10, jsPDF 4.2 |
| **Backend** | Node.js, Express 4.21, tsx, esbuild |
| **Database** | MySQL 8.0 / MariaDB 10.5+ (`mysql2/promise`) with in-memory fallback |
| **AI SDK** | `@google/genai` |
| **Fonts** | Playfair Display, Montserrat, Cairo (via Google Fonts) |

---

## Installation & Local Setup

### Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm** (or **Bun** — `bun.lock` is included)
- **MySQL 8.0** or **MariaDB 10.5+** *(optional — app runs with in-memory fallback without it)*

### Step-by-Step Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/jack4887/art-wool-carpet---premium-e-commerce---erp.git
   cd art-wool-carpet---premium-e-commerce---erp
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   ```bash
   cp .env.example .env
   ```

   Edit `.env` with your `GEMINI_API_KEY` and optional MySQL credentials (see [Environment Variables](#environment-variables)).

4. ***(Optional)* Set up the MySQL database**

   Create the database and import the generated SQL schema from the Admin ERP (`Relational Database` → **Export MySQL Schema & Seed Dump**), or run:

   ```bash
   mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS art_wool_carpet_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
   mysql -u root -p art_wool_carpet_db < art_wool_carpet_schema.sql
   ```

5. **Start the development server**

   ```bash
   npm run dev
   ```

   The Express server with Vite middleware will start at:

   ```
   http://localhost:3000
   ```

---

## Environment Variables

Defined in `.env.example`:

| Variable | Required | Description |
| :--- | :---: | :--- |
| `GEMINI_API_KEY` | Optional | Server-side Gemini API key |
| `MYSQL_HOST` | Optional | MySQL server hostname (defaults to `localhost`) |
| `MYSQL_PORT` | Optional | MySQL port (defaults to `3306`) |
| `MYSQL_USER` | Optional | MySQL username (defaults to `root`) |
| `MYSQL_PASSWORD` | Optional | MySQL password (defaults to empty string) |
| `MYSQL_DATABASE` | Optional | MySQL database name (defaults to `art_wool_carpet_db`) |

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Express + Vite middleware dev server via `tsx server.ts` on port `3000` |
| `npm run build` | Builds the Vite frontend into `dist/` and bundles `server.ts` into `dist/server.cjs` via `esbuild` |
| `npm run start` | Runs the production server (`node dist/server.cjs`) |
| `npm run lint` | Runs TypeScript type-checking (`tsc --noEmit`) |
| `npm run clean` | Removes build artifacts (`dist` and `server.js`) |

---

## Admin ERP Demo Access

Open the **Admin ERP Portal** from the storefront navigation and click **Auto-Fill Demo ERP Credentials**, or use the default local demo credentials pre-configured in `AdminLoginModal.tsx`:

- **Email:** `admin@artwoolcarpet.ae`
- **Password:** `admin123`
- **Roles available:** `Super Admin`, `General Manager`, `Warehouse Staff`, `Sales Staff`, `Accountant`

> **Security Note:** These credentials are strictly for local/demo exploration. Replace client-side demo login with server-side authentication, password hashing, and environment-backed secrets before deploying to production.

---

## MySQL Database Schema

The full DDL generator in `src/data/mysqlExporter.ts` targets **MySQL 8.0 / MariaDB 10.5+** (`utf8mb4` / `InnoDB`) and defines **12 tables**:

1. `categories` — Hierarchical carpet categories with unique slugs and self-referencing `parent_id`.
2. `products` — Master catalog (`sku`, `barcode`, Arabic/English names, pricing, flags, specs, JSON `images`).
3. `product_sizes` — Dimensions, square footage, and `price_multiplier` per product (`ON DELETE CASCADE`).
4. `warehouses` — Warehouse locations, codes, cities, capacities, and managers.
5. `inventory` — Per-warehouse, per-product, per-size stock quantities (`UNIQUE warehouse_product_size`).
6. `customers` — Customer profiles, groups (`Retail`, `Wholesale`, `VIP`, `Corporate`), discounts, and credit limits.
7. `orders` — Order records, JSON shipping address, delivery/payment methods, statuses, VAT, and totals.
8. `order_items` — Line items linked to `orders` and `products`.
9. `custom_carpet_requests` — Bespoke RFQ quotes (dimensions, project type, style, budget, status).
10. `audit_logs` — Admin action history with role, user, action, details, and IP.
11. `site_settings` — Key-value CMS & store configuration store.
12. `payment_gateways` — Enabled state, test mode flag, and JSON credentials for payment providers.

To download the complete `.sql` schema and seed `INSERT` statements populated with all current catalog data, open the **MySQL Export Modal** inside the ERP portal.

---

## REST API Reference

All routes are served by Express in `server.ts`:

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Service health check, version, and MySQL status |
| `GET` | `/api/products` | List persisted products |
| `POST` | `/api/products` | Create a product |
| `PUT` | `/api/products/:id` | Update a product by ID |
| `DELETE` | `/api/products/:id` | Delete a product by ID |
| `GET` | `/api/orders` | List persisted orders |
| `POST` | `/api/orders` | Create an order |
| `PUT` | `/api/orders/:id/status` | Update an order's fulfillment status |
| `POST` | `/api/orders/process-payment` | Process payment with 3DS simulation, VAT, fee, net payout & auto-webhook |
| `GET` | `/api/settings/payment` | Retrieve payment gateway configuration |
| `POST` | `/api/settings/payment` | Update payment gateway config (attempts MySQL sync to `payment_gateways`) |
| `GET` | `/api/settings/site` | Retrieve site & MySQL configuration settings |
| `POST` | `/api/settings/site` | Update site & MySQL configuration settings |
| `POST` | `/api/mysql/test-connection` | Ping a live MySQL host and report latency or fallback notice |
| `GET` | `/api/webhooks/logs` | List recent payment webhook event logs |
| `POST` | `/api/webhooks/simulate` | Dispatch a simulated webhook event (`charge.captured`, etc.) |
| `GET` | `/api/settlements/ledger` | Aggregate gross volume, gateway fees, VAT, and net payout summary |

---

## Project Structure

```text
.
├── docs/
│   └── buy-me-a-coffee.svg          # Custom PayPal $25 support button
├── src/
│   ├── components/
│   │   ├── admin/                   # ERP Admin Portal modules
│   │   │   ├── AdminDashboard.tsx
│   │   │   ├── AdminLoginModal.tsx
│   │   │   ├── AdvancedCarpetModal.tsx
│   │   │   ├── AuditLogsView.tsx
│   │   │   ├── CustomerManager.tsx
│   │   │   ├── InventoryManager.tsx
│   │   │   ├── MySqlExportModal.tsx
│   │   │   ├── OrderManager.tsx
│   │   │   ├── PaymentGatewayManager.tsx
│   │   │   ├── ProductManager.tsx
│   │   │   ├── QuotationManager.tsx
│   │   │   ├── ReceiptsManager.tsx
│   │   │   ├── TaxonomyManager.tsx
│   │   │   └── WebsiteCmsManager.tsx
│   │   └── store/                   # Customer Storefront views & modals
│   │       ├── AboutUsModal.tsx
│   │       ├── AboutUsPage.tsx
│   │       ├── ArtWoolLogo.tsx
│   │       ├── BlogsSection.tsx
│   │       ├── CareGuideModal.tsx
│   │       ├── CarpetDetailPage.tsx
│   │       ├── CartDrawer.tsx
│   │       ├── CheckoutModal.tsx
│   │       ├── ComparisonModal.tsx
│   │       ├── ContactUsModal.tsx
│   │       ├── ContactUsPage.tsx
│   │       ├── CustomCarpetModal.tsx
│   │       ├── CustomerReview.tsx
│   │       ├── DocumentationBookModal.tsx
│   │       ├── Footer.tsx
│   │       ├── FrontPageFeaturedPanels.tsx
│   │       ├── GoogleReviewsSection.tsx
│   │       ├── Header.tsx
│   │       ├── HelpFaqModal.tsx
│   │       ├── HelpFaqPage.tsx
│   │       ├── HeroSlider.tsx
│   │       ├── OnPageCheckout.tsx
│   │       ├── OrderTrackingModal.tsx
│   │       ├── ProductCard.tsx
│   │       ├── ProductSkeletonLoader.tsx
│   │       ├── RecentlyViewedSection.tsx
│   │       ├── RoomVisualizerModal.tsx
│   │       ├── RugAreasSection.tsx
│   │       ├── RugColorsSection.tsx
│   │       ├── TrustAndGuarantee.tsx
│   │       ├── WholesalePortalModal.tsx
│   │       └── WishlistModal.tsx
│   ├── context/
│   │   ├── AdminContext.tsx         # ERP state, roles, auth & admin tabs
│   │   └── StoreContext.tsx         # Storefront cart, filters, i18n & currency
│   ├── data/
│   │   ├── mockData.ts              # Initial categories, brands, products, warehouses, orders
│   │   └── mysqlExporter.ts         # MySQL 8.0 DDL & seed SQL dump generator
│   ├── hooks/
│   │   └── useTranslation.ts        # Translation hook (EN / AR / UR)
│   ├── types/
│   │   └── index.ts                 # Shared TypeScript interfaces
│   ├── utils/
│   │   ├── emailService.ts          # Order & notification email helpers
│   │   └── translations.ts          # Multi-language dictionary
│   ├── App.tsx                      # Root storefront / ERP router & global modals
│   ├── index.css                    # Tailwind CSS 4 entry
│   └── main.tsx                     # React DOM entry point
├── .env.example                     # Environment variable template
├── index.html                       # HTML entry & Google Fonts
├── LICENSE                          # Apache License 2.0
├── metadata.json                    # App metadata
├── package.json                     # Dependencies & npm scripts
├── server.ts                        # Express backend, APIs, MySQL & Vite middleware
├── tsconfig.json                    # TypeScript configuration
└── vite.config.ts                   # Vite configuration
```

---

## Production Build & Deployment

```bash
# 1. Type-check
npm run lint

# 2. Build frontend + bundle Express server
npm run build

# 3. Start production server (serves dist/ + /api/* on port 3000)
NODE_ENV=production npm start
```

- Built client assets are emitted to `dist/`.
- The bundled Express server entry point is `dist/server.cjs`.
- Ensure `NODE_ENV=production` is set so Express serves static files from `dist/` instead of mounting Vite middleware.

---

## License

This project is licensed under the **Apache License 2.0** — see the [LICENSE](LICENSE) file for details.

---

## Support

If this project saved you time or helped you ship faster, consider buying me a coffee! Clicking the button below opens PayPal with **$25** prefilled by default.

<a href="https://paypal.me/mayodxv/25" target="_blank" rel="noopener noreferrer">
  <img src="docs/buy-me-a-coffee.svg" alt="Buy me a coffee via PayPal - $25" height="60" />
</a>
