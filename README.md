# Store Rating Platform

A full-stack web application where users can browse registered stores and submit ratings. Built with Express.js, PostgreSQL, and React.

## 🚀 Features

- **Role-Based Access Control:** Distinct dashboards for Admins, Store Owners, and Normal Users.
- **Admin Console:** Manage users, stores, and view platform-wide analytics.
- **Store Rating:** Real-time average ratings with individual user feedback.
- **Search & Filtering:** Dynamic store search and administrative list filtering.
- **Security:** JWT-based authentication and Bcrypt password hashing.

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL with Sequelize ORM
- **Frontend:** React (Vite), Tailwind CSS v4, Lucide Icons
- **Forms:** React Hook Form + Zod

## 📦 Installation & Setup

### Prerequisites
- Node.js (v20+)
- PostgreSQL

### 1. Clone the Repository
```bash
git clone https://github.com/rohanhake98/Store-Rating-Platform.git
cd Store-Rating-Platform
```

### 2. Backend Setup
```bash
cd backend
npm install
```
Create a `.env` file in the `backend` directory:
```env
PORT=5000
DB_NAME=store_rating_db
DB_USER=your_postgres_user
DB_PASS=your_postgres_password
DB_HOST=localhost
JWT_SECRET=your_secret_key
NODE_ENV=development
```
Run database migrations:
```bash
npx sequelize-cli db:migrate
```
Start the server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📝 Form Validation Rules

- **Name:** 20–60 characters.
- **Address:** Maximum 400 characters.
- **Password:** 8–16 characters, 1 uppercase letter, 1 special character.
- **Email:** Standard email format.

## 📄 License
This project is licensed under the ISC License.
