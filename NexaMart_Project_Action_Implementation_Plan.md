# NexaMart — Project Action Plan, Implementation Plan & Walkthrough

## 1. Project Overview

**Project Name:** NexaMart  
**Project Type:** Full-stack e-commerce web application  
**Goal:** Build a practical online shopping platform where customers can browse products, manage a cart, complete checkout, place orders, and where administrators can manage products and orders.

### Main Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | Next.js | Full web application framework |
| UI | React | Build interactive user interfaces |
| Language | TypeScript | Type-safe JavaScript development |
| Styling | Tailwind CSS | UI styling |
| Runtime | Node.js | Runs the Next.js application |
| Backend | Next.js API Routes | Server-side API/backend logic |
| Database | PostgreSQL | Persistent application data |
| Database Tool | pgAdmin / psql | Database management |
| Version Control | Git + GitHub | Source-code management |
| Future | Django | Separate learning project after NexaMart |

---

# 2. PHP/XAMPP Mental Model

The developer already understands PHP/XAMPP, so use this comparison while learning NexaMart.

## Traditional PHP/XAMPP

```text
Browser
   |
   v
Apache
   |
   v
PHP
   |
   v
MySQL
```

## NexaMart

```text
Browser
   |
   v
Next.js + React
   |
   v
Next.js API
   |
   v
PostgreSQL
```

### Concept Mapping

| PHP/XAMPP | NexaMart |
|---|---|
| Apache | Node.js + Next.js server |
| PHP | TypeScript/Next.js server-side code |
| PHP page | Next.js page.tsx |
| $_GET / $_POST | Request data in API routes |
| MySQL | PostgreSQL |
| phpMyAdmin | pgAdmin / database tools |
| SQL | SQL |
| PHP session/cart | React Context / CartProvider |
| PHP routing | Next.js file-based routing |
| PHP form | React form |
| PHP backend endpoint | Next.js API route |
| include/require | React components/imports |
| CSS | Tailwind CSS |

The programming concepts are mostly the same; the tools and syntax are different.

---

# 3. Current Project Status

## Completed

- [x] Next.js project created
- [x] React configured
- [x] TypeScript configured
- [x] Tailwind CSS configured
- [x] Home page
- [x] Products page
- [x] Product data
- [x] CartProvider
- [x] Add to cart
- [x] Cart page
- [x] Increase quantity
- [x] Decrease quantity
- [x] Remove product
- [x] Clear cart
- [x] Checkout page
- [x] Customer checkout form
- [x] Order summary
- [x] Order success page
- [x] Cart → Checkout navigation
- [x] Checkout → Order Success navigation

## Not Yet Completed

- [ ] PostgreSQL installation/configuration
- [ ] Database creation
- [ ] Database connection
- [ ] Database schema
- [ ] Order API
- [ ] Save orders to PostgreSQL
- [ ] Connect checkout to API
- [ ] Product database
- [ ] Product API
- [ ] User registration
- [ ] Login/authentication
- [ ] Customer order history
- [ ] Admin dashboard
- [ ] Product management
- [ ] Inventory management
- [ ] Payment integration
- [ ] Deployment
- [ ] Final testing
- [ ] GitHub final push

---

# 4. Action Plan

## Phase 1 — Development Environment

### Goal

Make sure all required development tools work.

### Check

```powershell
node -v
npm -v
psql --version
git --version
```

### Required

- Node.js
- npm
- PostgreSQL
- Git
- VS Code

---

# 5. Phase 2 — PostgreSQL

## Goal

Create the real NexaMart database.

### Steps

1. Install PostgreSQL.
2. Start PostgreSQL service.
3. Verify `psql`.
4. Open pgAdmin or psql.
5. Create database:

```sql
CREATE DATABASE nexamart;
```

### Database Architecture

```text
nexamart
   |
   +-- users
   |
   +-- products
   |
   +-- categories
   |
   +-- orders
   |
   +-- order_items
   |
   +-- payments
   |
   +-- addresses
```

---

# 6. Phase 3 — Database Design

## Users

Stores customers/admins.

Example fields:

```text
id
name
email
password
role
created_at
```

## Products

Stores products sold by NexaMart.

```text
id
name
description
price
category_id
stock
image
created_at
```

## Categories

```text
id
name
description
```

## Orders

Stores the main order.

```text
id
user_id
total
status
payment_method
created_at
```

## Order Items

Stores individual products inside an order.

```text
id
order_id
product_id
quantity
price
```

## Payments

```text
id
order_id
amount
method
status
transaction_reference
created_at
```

---

# 7. Database Relationships

```text
USER
 |
 | 1
 |
 | many
 v
ORDERS
 |
 | 1
 |
 | many
 v
ORDER_ITEMS
 |
 | many
 |
 | 1
 v
PRODUCTS
 |
 | many
 |
 | 1
 v
CATEGORIES
```

Example:

```text
Allan
  |
  +-- Order #1001
        |
        +-- Laptop x1
        +-- Mouse x2
        +-- Keyboard x1
```

---

# 8. Phase 4 — Connect Next.js to PostgreSQL

## Goal

Allow the application backend to communicate with PostgreSQL.

Typical architecture:

```text
React UI
   |
   | HTTP request
   v
Next.js API
   |
   | database query
   v
PostgreSQL
```

### Environment Variables

Create:

```text
.env.local
```

Never commit `.env.local` to GitHub.

Example structure:

```env
DATABASE_URL="postgresql://USERNAME:PASSWORD@localhost:5432/nexamart"
```

Do not put real passwords in documentation or GitHub.

---

# 9. Phase 5 — ORM / Database Layer

Choose one database access approach and use it consistently.

Recommended for learning NexaMart:

**Prisma + PostgreSQL**

Conceptually:

```text
Next.js
   |
Prisma
   |
PostgreSQL
```

Prisma allows TypeScript code to work with database records without manually writing every SQL query.

Example concept:

```text
Create order
     |
     v
Prisma
     |
     v
PostgreSQL
```

---

# 10. Phase 6 — Build the Order API

## Goal

Turn the current fake checkout into a real backend operation.

Current flow:

```text
Checkout
   |
   v
clearCart()
   |
   v
Order Success
```

Target flow:

```text
Checkout
   |
   v
POST /api/orders
   |
   v
Validate data
   |
   v
Create order
   |
   v
Create order items
   |
   v
PostgreSQL
   |
   v
Return order ID
   |
   v
Order Success
```

---

# 11. Order API

Endpoint:

```text
POST /api/orders
```

Example request:

```json
{
  "customerName": "Customer Name",
  "email": "customer@example.com",
  "phone": "0772123456",
  "address": "Kabale, Uganda",
  "paymentMethod": "cash",
  "items": [
    {
      "productId": 1,
      "quantity": 2
    }
  ]
}
```

Example response:

```json
{
  "success": true,
  "orderId": 1001
}
```

---

# 12. Phase 7 — Connect Checkout to API

Current:

```text
Place Order
   |
   v
window.location.href
```

New:

```text
Place Order
   |
   v
fetch("/api/orders")
   |
   v
Backend
   |
   v
Database
   |
   v
Success
```

The checkout page should:

1. Collect customer details.
2. Collect payment method.
3. Read cart products.
4. Send order to API.
5. Wait for API response.
6. Clear cart only after successful order creation.
7. Redirect to order-success.
8. Display the order ID.

---

# 13. Important Backend Rule

Never trust totals calculated only in the browser.

The browser can send:

```text
product ID
quantity
```

The backend should retrieve the actual product price from the database and calculate:

```text
quantity × database price
```

Then calculate the final total.

This prevents users from manipulating prices through browser tools.

---

# 14. Phase 8 — Product Database

Currently products come from:

```text
data/products.ts
```

Eventually:

```text
PostgreSQL
    |
    v
Product API
    |
    v
Next.js
    |
    v
Products Page
```

Current:

```text
products.ts
   |
   v
Products Page
```

Target:

```text
PostgreSQL
   |
   v
/api/products
   |
   v
Products Page
```

---

# 15. Phase 9 — Authentication

Build:

```text
Register
Login
Logout
Profile
```

User flow:

```text
Register
   |
   v
Database
   |
   v
Login
   |
   v
Authentication
   |
   v
Customer Account
```

Roles:

```text
CUSTOMER
ADMIN
```

---

# 16. Phase 10 — Customer Features

Customer dashboard:

```text
My Account
   |
   +-- Profile
   |
   +-- My Orders
   |
   +-- Order Details
   |
   +-- Logout
```

Order history:

```text
Order #1001
Status: Confirmed
Total: UGX 150,000
Date: ...
```

---

# 17. Phase 11 — Admin Dashboard

Admin dashboard:

```text
ADMIN
 |
 +-- Dashboard
 |
 +-- Products
 |     +-- Add
 |     +-- Edit
 |     +-- Delete
 |
 +-- Orders
 |     +-- View
 |     +-- Update status
 |
 +-- Customers
 |
 +-- Inventory
 |
 +-- Payments
```

Possible order statuses:

```text
PENDING
CONFIRMED
PROCESSING
SHIPPED
DELIVERED
CANCELLED
```

---

# 18. Phase 12 — Payment Integration

Start with:

```text
Cash on Delivery
```

Then integrate real payments later.

Possible structure:

```text
Checkout
   |
   +-- Cash
   |
   +-- Mobile Money
   |
   +-- Card
```

Payment architecture:

```text
NexaMart
   |
Payment API
   |
Payment Provider
   |
Mobile Money / Card
```

Do not store raw card numbers or sensitive payment credentials in the NexaMart database.

---

# 19. Phase 13 — Testing

Test every major feature.

## Products

- [ ] Products display
- [ ] Product details work
- [ ] Correct prices
- [ ] Correct categories

## Cart

- [ ] Add product
- [ ] Increase quantity
- [ ] Decrease quantity
- [ ] Remove product
- [ ] Clear cart
- [ ] Total is correct

## Checkout

- [ ] Required fields work
- [ ] Invalid email rejected
- [ ] Payment method required
- [ ] Correct total
- [ ] Order submitted

## Backend

- [ ] API receives request
- [ ] API validates data
- [ ] Order saved
- [ ] Order items saved
- [ ] Database relationships work

## Authentication

- [ ] Register
- [ ] Login
- [ ] Logout
- [ ] Protected pages
- [ ] Admin protection

---

# 20. Phase 14 — Git and GitHub

After each major milestone:

```powershell
git status
git add .
git commit -m "Describe the change"
git push
```

Useful checkpoints:

```text
Initial project
Frontend complete
Cart complete
Checkout complete
Database connected
Order API complete
Authentication complete
Admin dashboard complete
Final release
```

Never commit:

```text
.env
.env.local
passwords
API keys
database credentials
```

---

# 21. Recommended Project Structure

Target structure:

```text
nexamart/
│
├── app/
│   ├── page.tsx
│   │
│   ├── products/
│   │   └── page.tsx
│   │
│   ├── cart/
│   │   └── page.tsx
│   │
│   ├── checkout/
│   │   └── page.tsx
│   │
│   ├── order-success/
│   │   └── page.tsx
│   │
│   ├── account/
│   │   └── page.tsx
│   │
│   ├── admin/
│   │   └── page.tsx
│   │
│   └── api/
│       ├── orders/
│       │   └── route.ts
│       │
│       ├── products/
│       │   └── route.ts
│       │
│       └── auth/
│           └── route.ts
│
├── components/
│   ├── CartProvider.tsx
│   ├── Navbar.tsx
│   ├── ProductCard.tsx
│   └── ...
│
├── data/
│   └── products.ts
│
├── lib/
│   ├── db.ts
│   └── ...
│
├── prisma/
│   └── schema.prisma
│
├── public/
│
├── .env.local
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

---

# 22. Full User Journey

This is the complete customer journey we are building:

```text
HOME
 |
 v
PRODUCTS
 |
 | Add to Cart
 v
CART
 |
 | Proceed to Checkout
 v
CHECKOUT
 |
 | Customer details
 | Payment method
 | Order items
 |
 | Place Order
 v
POST /api/orders
 |
 v
BACKEND VALIDATION
 |
 v
POSTGRESQL
 |
 | Save Order
 | Save Order Items
 |
 v
ORDER SUCCESS
 |
 v
CUSTOMER ACCOUNT
 |
 v
ORDER HISTORY
```

---

# 23. Full Technical Architecture

```text
                         USER
                           |
                           v
                     WEB BROWSER
                           |
                           v
              +-------------------------+
              |       NEXT.JS APP       |
              |                         |
              | React Components        |
              | TypeScript              |
              | Tailwind CSS            |
              | Pages                   |
              +------------+------------+
                           |
                           | HTTP
                           v
              +-------------------------+
              |      API ROUTES         |
              |                         |
              | /api/products           |
              | /api/orders             |
              | /api/auth               |
              +------------+------------+
                           |
                           v
                     DATABASE LAYER
                           |
                         Prisma
                           |
                           v
              +-------------------------+
              |       PostgreSQL        |
              |                         |
              | users                   |
              | products                |
              | categories              |
              | orders                  |
              | order_items             |
              | payments                |
              +-------------------------+
```

---

# 24. Development Order

Follow this exact order to avoid confusion:

```text
1. PostgreSQL
      ↓
2. Database
      ↓
3. Prisma
      ↓
4. Database schema
      ↓
5. Database connection
      ↓
6. Order API
      ↓
7. Checkout API integration
      ↓
8. Product database
      ↓
9. Product API
      ↓
10. Authentication
      ↓
11. Customer dashboard
      ↓
12. Admin dashboard
      ↓
13. Payment integration
      ↓
14. Testing
      ↓
15. Deployment
```

---

# 25. How We Will Learn While Building

Do not just copy code.

For every important feature, understand these five questions:

### 1. What problem are we solving?

Example:

> We need to save customer orders permanently.

### 2. Where does the code live?

Example:

```text
app/api/orders/route.ts
```

### 3. What does the frontend send?

Example:

```text
customer information
cart items
payment method
```

### 4. What does the backend do?

Example:

```text
validate
calculate
save
respond
```

### 5. Where is the data stored?

Example:

```text
PostgreSQL
```

---

# 26. PHP/XAMPP Translation During Development

Whenever we build a NexaMart feature, translate it mentally like this:

```text
PHP form
    ↓
React form

PHP POST
    ↓
fetch() / API request

PHP backend
    ↓
Next.js API route

MySQL
    ↓
PostgreSQL

SQL query
    ↓
Prisma / SQL

phpMyAdmin
    ↓
pgAdmin

PHP session
    ↓
React state / authentication system
```

---

# 27. Final Project Goal

By the end, NexaMart should be a real full-stack application, not just a frontend demo.

```text
                    NEXAMART
                       |
        +--------------+--------------+
        |              |              |
        v              v              v
     CUSTOMER        ADMIN          DATABASE
        |              |              |
        |              |              |
   Browse Products  Manage Products   PostgreSQL
   Add to Cart      Manage Orders
   Checkout         Manage Users
   Place Orders     Inventory
   View Orders
        |
        +--------------+
                       |
                       v
                    API
                       |
                       v
                  PostgreSQL
```

---

# 28. Definition of "Finished"

NexaMart is considered complete when:

- [ ] Customer can browse products.
- [ ] Customer can add products to cart.
- [ ] Customer can change quantities.
- [ ] Customer can checkout.
- [ ] Customer can place an order.
- [ ] Order is stored in PostgreSQL.
- [ ] Customer receives an order ID.
- [ ] Customer can view order history.
- [ ] Customer can register/login.
- [ ] Admin can login.
- [ ] Admin can manage products.
- [ ] Admin can manage orders.
- [ ] Inventory is tracked.
- [ ] Payment flow is implemented or safely mocked.
- [ ] Validation and error handling work.
- [ ] Application has been tested.
- [ ] Environment variables are protected.
- [ ] Code is pushed to GitHub.
- [ ] Application is deployed.

---

# 29. Immediate Next Step

We are currently here:

```text
[x] Frontend shopping flow
[x] Cart
[x] Checkout UI
[x] Order success UI
[ ] PostgreSQL
```

Therefore the next action is:

```text
INSTALL POSTGRESQL
        ↓
VERIFY psql
        ↓
CREATE nexamart DATABASE
        ↓
INSTALL DATABASE DEPENDENCIES
        ↓
CREATE DATABASE SCHEMA
        ↓
CONNECT NEXT.JS
```

Do not jump ahead.

Finish each phase before moving to the next one.

---

# 30. Quick Reference Commands

## Start project

```powershell
npm run dev
```

## Check Node

```powershell
node -v
```

## Check npm

```powershell
npm -v
```

## Check PostgreSQL

```powershell
psql --version
```

## Check Git

```powershell
git --version
```

## Git status

```powershell
git status
```

## Commit

```powershell
git add .
git commit -m "Your message"
```

## Push

```powershell
git push
```

---

# 31. Important Security Rules

Never put these directly into source code:

```text
Database password
API keys
Payment secrets
JWT secrets
Private credentials
```

Use:

```text
.env.local
```

and make sure it is ignored by Git.

---

# 32. Learning Outcome

After finishing NexaMart, you should be able to explain:

```text
What is React?
What is Next.js?
What is TypeScript?
What is Tailwind?
What is Node.js?
What is an API?
What is REST?
What is PostgreSQL?
What is an ORM?
What is Prisma?
What is authentication?
What is authorization?
How does frontend communicate with backend?
How does backend communicate with database?
How does an e-commerce order move through the system?
```

Then we can start Django and compare:

```text
PHP
   vs
Next.js
   vs
Django
```

using the knowledge gained from NexaMart.

---

# 33. One-Sentence Architecture

Remember this:

> **NexaMart uses React/Next.js to build the interface, Next.js APIs to handle backend requests, Prisma to communicate with PostgreSQL, and PostgreSQL to permanently store application data.**

---

## Current checkpoint

**We are at: PostgreSQL setup.**

Once PostgreSQL is installed and verified, continue from:

```text
PostgreSQL
   ↓
Create nexamart database
   ↓
Connect Next.js
```

This document is the master roadmap for the remaining NexaMart development.
