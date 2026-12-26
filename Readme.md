# Sweety-Blood Glucose Tracker

- a small web app where a diabetes patient records up to 4 blood glucose readings a day and views daily and monthly reports. Build with Node.js + Express API, a PostgreSQL database and a React frontend.

### Demo Login Credentials

- Email: demo@sweety.com
- password : Demo@123

### Assumption made for TimeZone

- JavaScript's date handling can cause timezone-related issues.

For example, using:

```bash
new Date().toISOString().split("T")[0];
```

returns the UTC date, which may be different from the current date in India.

For Sweety, we are assuming the patient's timezone is IST.

### with more time provided i could improve email authentication , forgot password implementation by sending email to the user for settiong up new user

## Database Setup (PostgreSQL)

### 1. Install PostgreSQL

Download and install PostgreSQL from [postgresql.org/download](https://www.postgresql.org/download/).

Ensure that the PostgreSQL service is running and remember the password configured during installation.

### 2. Create the database

Open SQL Shell (psql) or the terminal:

```bash
psql -U postgres
```

Create a new database:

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

This creates the required tables, foreign keys, unique constraints, and validation constraints.

### 4. Verify the database tables

Connect to the database:

```bash
psql -U postgres -d sweety
```

List the available tables:

```sql
\dt
```

The following tables should be available:

- `users` — Stores user account information and hashed passwords.
- `readings` — Stores user-specific blood glucose readings.

### 5. Configure database environment variables

Add the following variables to the `.env` file inside the backend directory:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=your_postgresql_password
DB_NAME=sweety
DATABASE_URL=
```

Replace `your_postgresql_password` with your PostgreSQL password.

Leave `DATABASE_URL` empty when using a local database.

### 6. Seed the database

After installing the backend dependencies, run the following command from the backend directory:

```bash
node src/scripts/seed.js
```

This populates the database with demo users and sample glucose readings.

### 7. Verify seeded data

Execute the following SQL queries:

```sql
SELECT id, name, email FROM users;

SELECT * FROM readings;
```

The database is now ready to use.

### Optional: Cloud PostgreSQL

The application also supports Neon PostgreSQL. To use a cloud database, initialize it using the provided schema and configure `DATABASE_URL` in the backend `.env` file.
