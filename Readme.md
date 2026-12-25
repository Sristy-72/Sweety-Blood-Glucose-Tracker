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
