# Sweety – Blood Glucose Tracker

Sweety is a small web application that allows diabetic patients to record up to four blood glucose readings per day and view daily, month-to-date, and monthly reports.

The application is built using Node.js, Express.js, PostgreSQL, and React.

## Live Demo

- **Frontend:** https://sweety-sristy1.vercel.app/
- **Backend (Health Check):** https://sweety-blood-glucose-tracker-q0zp.onrender.com/api/health

### Demo Login Credentials

- **Email:** demo@sweety.com
- **Password:** Demo@123

## Features

- User registration and login with JWT authentication.
- Add, view, edit, and delete blood glucose readings.
- Input validation and duplicate reading prevention.
- Daily, month-to-date, and monthly reports.
- Highest, lowest, average glucose values and total reading count.
- Glucose trend visualization using Recharts.
- Responsive and user-friendly interface.

## Tech Stack

- **Frontend:** React, Vite, Tailwind CSS, Axios, Recharts
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **Authentication:** JWT, bcrypt, HTTP-only cookies
- **Deployment:** Vercel, Render, Neon

## Local Setup

### Prerequisites

- Node.js and npm
- PostgreSQL
- Git

Clone the repository and open the project directory.

## Database Setup (PostgreSQL)

### 1. Install PostgreSQL

Download and install PostgreSQL from [postgresql.org/download](https://www.postgresql.org/download/).

Ensure that the PostgreSQL service is running.

### 2. Create the database

Open SQL Shell (psql) or the terminal:

```bash
psql -U postgres
```

Create the database:

```sql
CREATE DATABASE sweety;
```

Exit the PostgreSQL shell:

```sql
\q
```

### 3. Initialize the database schema

Navigate to the backend directory:

```bash
cd backend
```

Execute the provided schema file:

```bash
psql -U postgres -d sweety -v ON_ERROR_STOP=1 -f src/scripts/schema.sql
```

This creates the `users` and `readings` tables along with the required relationships and constraints.

### 4. Verify the database tables

```bash
psql -U postgres -d sweety
```

```sql
\dt
```

The following tables should be available:

- `users` — Stores user information and hashed passwords.
- `readings` — Stores user-specific glucose readings.

Exit the PostgreSQL shell before proceeding.

## Backend Setup

### 1. Install dependencies

From the backend directory:

```bash
npm install
```

### 2. Configure environment variables

Create a `.env` file inside the backend directory using `.env.example` as a reference.

```env
PORT=5001
NODE_ENV=development

DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
DB_NAME=sweety

DATABASE_URL=

JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Replace the PostgreSQL password and JWT secret with your own values.

Leave `DATABASE_URL` empty when using local PostgreSQL.

### 3. Seed the database

```bash
node src/scripts/seed.js
```

This creates demo users and sample glucose readings for testing the application.

To verify the seeded data, run the following queries in PostgreSQL:

```sql
SELECT id, name, email FROM users;

SELECT * FROM readings;
```

### 4. Start the backend server

```bash
npm run dev
```

The backend will run at:

http://localhost:5001

## Frontend Setup

Open a new terminal and navigate to the frontend directory from the project root.

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5001/api
```

Start the frontend:

```bash
npm run dev
```

The application will be available at:

http://localhost:5173

Log in using the demo credentials provided above.

## Testing

### Automated Tests

To run the backend automated tests, navigate to the backend directory:

```bash
npm test
```

### API Testing

The REST APIs can also be tested using Postman.

Base URL:

```text
http://localhost:5001/api
```

The main scenarios to test are:

- User registration, login, and logout.
- Adding, updating, and deleting readings.
- Invalid glucose values and future dates.
- Duplicate readings for the same slot and date.
- Unauthorized access to protected routes.
- Report calculations.

## Cloud Database (Optional)

The application also supports Neon PostgreSQL.

To use a cloud database, initialize it using the provided schema and set the `DATABASE_URL` in the backend `.env` file.

The deployed application uses Neon for PostgreSQL, Render for the backend, and Vercel for the frontend.

## Screenshots

### Dashboard

![Dashboard](Dashboard.png)

### Glucose Readings

![Glucose Readings](readings.png)

### Reports

![Reports](report.png)

## Notes

### Assumptions

**Timezone**

JavaScript's date handling can cause timezone-related issues. For example:

```javascript
new Date().toISOString().split("T")[0];
```

This returns the UTC date, which may differ from the current date in India. For Sweety, I have assumed that the patient's timezone is IST (Asia/Kolkata).

**Glucose readings and reports**

- All glucose values are measured in mg/dL.
- A patient can record one reading per slot, with a maximum of four readings per day.
- Missing readings are not considered zero while calculating averages.
- Monthly reports represent the previous calendar month relative to the selected date.
- The seeded data is fictional and intended for demonstration.

### Improvements with More Time

With more development time, I would like to implement:

- Email verification during user registration.
- Forgot password and secure password reset through email.
- Scheduled reminders for recording glucose readings.
- More comprehensive backend and frontend automated tests.
- Docker support to simplify local setup.
- Downloadable glucose reports.

## Author

**Sristy**

[GitHub Profile](https://github.com/Sristy-72)
