# Product Requirements Document (PRD)
## Store Rating Platform — FullStack Intern Coding Challenge

**Version:** 1.0
**Author:** Rohan Hake
**Status:** Draft for Development

---

## 1. Overview

A full-stack web application where normal users can browse registered stores and submit ratings (1–5) for them. The platform has a single login system with three roles — System Administrator, Normal User, and Store Owner — each with role-specific dashboards and permissions.

---

## 2. Tech Stack & Tools

| Layer | Tool / Technology | Notes |
|---|---|---|
| Backend Framework | Express.js | Simple, well-documented, fastest to build REST APIs with |
| Database | PostgreSQL | Strong relational integrity for users/stores/ratings; works well with Sequelize/Prisma |
| ORM | Sequelize or Prisma | Schema migrations, model relations, query building |
| Frontend | React.js (Vite) | Fast dev server, component-based UI |
| Routing (Frontend) | React Router | Role-based protected routes |
| State Management | React Context API (or Redux Toolkit if app grows) | Auth state, user role, store list |
| Styling | Tailwind CSS | Quick, consistent UI without custom CSS overhead |
| Auth | JWT (jsonwebtoken) + bcrypt | Stateless auth tokens; bcrypt for password hashing |
| Validation | Joi or express-validator (backend), React Hook Form + Yup/Zod (frontend) | Enforces the rules in Section 5 |
| API Testing | Postman | Manual endpoint verification during development |
| Version Control | Git + GitHub | Source control and submission |
| Environment Config | dotenv | Manage DB credentials, JWT secret, port |

---

## 3. User Roles

1. **System Administrator**
2. **Normal User**
3. **Store Owner**

All three log in through a single shared login page. After authentication, the user is redirected based on their role.

---

## 4. Functional Requirements

### 4.1 System Administrator
- Add new stores (Name, Email, Address, assign a Store Owner).
- Add new normal users and admin users (Name, Email, Password, Address).
- View a dashboard showing: total users, total stores, total ratings submitted.
- View a list of all stores with Name, Email, Address, and average Rating.
- View a list of normal and admin users with Name, Email, Address, and Role.
- Filter any listing by Name, Email, Address, and Role.
- View full details of any user (Name, Email, Address, Role); if the user is a Store Owner, also display their store's Rating.
- Sort any table column (ascending/descending).
- Log out.

### 4.2 Normal User
- Sign up via a registration form (Name, Email, Address, Password).
- Log in / log out.
- Update password after logging in.
- View a list of all registered stores with: Store Name, Address, Overall Rating, the user's own submitted rating, an option to submit a rating, and an option to modify it.
- Search stores by Name and Address.
- Submit a rating (1–5) for any store.
- Modify a previously submitted rating.

### 4.3 Store Owner
- Log in / log out.
- Update password after logging in.
- Dashboard showing: list of users who rated their store, and the store's average rating.

---

## 5. Form Validation Rules

| Field | Rule |
|---|---|
| Name | Minimum 20 characters, maximum 60 characters |
| Address | Maximum 400 characters |
| Password | 8–16 characters, at least 1 uppercase letter and 1 special character |
| Email | Must follow standard email format validation |

These rules apply on both frontend (immediate feedback) and backend (source of truth — never trust the client alone).

---

## 6. Database Schema (High-Level)

**users**
- id (PK)
- name
- email (unique)
- password (hashed)
- address
- role (enum: admin, normal_user, store_owner)
- created_at

**stores**
- id (PK)
- name
- email
- address
- owner_id (FK → users.id)
- created_at

**ratings**
- id (PK)
- user_id (FK → users.id)
- store_id (FK → stores.id)
- rating (integer, 1–5)
- created_at
- updated_at
- Unique constraint on (user_id, store_id) — a user can rate a store only once, but can update it.

Store's "Overall Rating" = `AVG(ratings.rating) WHERE store_id = X`.

---

## 7. Suggested API Endpoints

**Auth**
- `POST /api/auth/signup` — normal user registration
- `POST /api/auth/login` — shared login for all roles
- `PUT /api/auth/update-password` — authenticated

**Admin**
- `POST /api/admin/users` — create user/admin
- `POST /api/admin/stores` — create store
- `GET /api/admin/dashboard` — totals (users, stores, ratings)
- `GET /api/admin/users` — list + filter + sort
- `GET /api/admin/stores` — list + filter + sort
- `GET /api/admin/users/:id` — user detail (includes rating if store owner)

**Normal User**
- `GET /api/stores` — list + search by name/address
- `POST /api/stores/:id/rating` — submit rating
- `PUT /api/stores/:id/rating` — modify rating

**Store Owner**
- `GET /api/store-owner/dashboard` — raters list + average rating

All routes except signup/login require a JWT in the `Authorization` header; role-based middleware restricts access per route.

---

## 8. Non-Functional Requirements

- Passwords must be hashed with bcrypt before storage; never store plaintext.
- All list endpoints must support pagination, filtering, and sorting at the database query level (not in-memory) for scalability.
- API responses follow a consistent JSON shape: `{ success, data, message }`.
- Backend and frontend validation must match exactly to avoid inconsistent UX.
- Use environment variables for all secrets and DB connection strings.
- Code organized by feature/module (controllers, routes, models, middleware) for maintainability.

---

## 9. Suggested Folder Structure

```
project-root/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── validators/
│   │   └── server.js
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── context/
    │   ├── routes/
    │   ├── services/ (API calls)
    │   └── App.jsx
    └── package.json
```

---

## 10. Out of Scope (for V1)

- Email verification / password reset via email.
- Store owner self-registration (owners are created by admin only).
- Multi-store ownership per owner (assume 1 owner → 1 store for simplicity).
