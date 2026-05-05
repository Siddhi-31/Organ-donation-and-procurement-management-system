# OrganLink — Organ Donation Management System
A full-stack student project built with Node.js, Express, and MySQL.

---

## 📁 Project Structure
```
organ-donation/
├── server.js          ← Express backend (API routes + DB connection)
├── package.json       ← Node.js dependencies
├── schema.sql         ← MySQL database schema + sample data
└── public/
    └── index.html     ← Frontend (HTML + CSS + JS, single file)
```

---

## 🛠️ Step-by-Step Setup

### Step 1 — Install Prerequisites
Make sure you have installed:
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MySQL](https://dev.mysql.com/downloads/mysql/) (v8 recommended)

Verify installation:
```bash
node --version
mysql --version
```

---

### Step 2 — Set Up the Database

Open MySQL in your terminal or MySQL Workbench and run the schema file:

**Option A – Terminal:**
```bash
mysql -u root -p < schema.sql
```

**Option B – MySQL Workbench / phpMyAdmin:**
- Open the `schema.sql` file
- Run all statements

This will:
- Create the `organ_donation_db` database
- Create all 6 tables
- Insert sample data

---

### Step 3 — Configure Database Credentials

Open `server.js` and update the connection block (around line 11):

```javascript
const db = mysql.createConnection({
  host:     'localhost',
  user:     'root',       // ← your MySQL username
  password: '',           // ← your MySQL password
  database: 'organ_donation_db'
});
```

---

### Step 4 — Install Node Dependencies

In the project folder, run:

```bash
cd organ-donation
npm install
```

This installs: `express`, `mysql2`, `cors`

---

### Step 5 — Start the Server

```bash
node server.js
```

You should see:
```
✅ Connected to MySQL database.
🚀 Server running at http://localhost:3000
```

---

### Step 6 — Open the App

Open your browser and go to:
```
http://localhost:3000
```

The frontend is served automatically from the `public/` folder.

---

## 🚀 Features

| Feature | Route |
|---|---|
| Dashboard with counts | `/` |
| Register User | POST `/api/users` |
| View Users | GET `/api/users` |
| Register Patient | POST `/api/patients` |
| Register Donor | POST `/api/donors` |
| Add Organization | POST `/api/organizations` |
| Add Doctor | POST `/api/doctors` |
| Add Transplant Record | POST `/api/transplants` |
| View All Transplants (JOIN) | GET `/api/transplants` |

---

## 🗄️ Database Schema

```
user(User_ID, Name, Address, DOB)
patient(Patient_ID, User_ID, Organ_Required, Reason_For_Procurement)
donor(Donor_ID, User_ID, Organ_Donated, Reason_For_Donation)
organization(Organization_ID, Org_Name, Location, Government_Approved)
doctor(Doctor_ID, Name, Specialization, Organization_ID)
transplant(Transplant_ID, Patient_ID, Donor_ID, Doctor_ID, Transplant_Date, Status)
```

---

## ❗ Troubleshooting

| Problem | Solution |
|---|---|
| `ECONNREFUSED` on startup | MySQL is not running. Start MySQL service. |
| `ER_ACCESS_DENIED_ERROR` | Wrong username/password in `server.js` |
| `ER_NO_SUCH_TABLE` | Run `schema.sql` first |
| Blank page in browser | Check browser console; ensure server is on port 3000 |
| Port 3000 in use | Change `PORT` at the bottom of `server.js` and update `API` in `index.html` |

---

## 💡 Quick Start (Summary)
```bash
# 1. Import DB
mysql -u root -p < schema.sql

# 2. Install packages
npm install

# 3. Start server
node server.js

# 4. Open browser → http://localhost:3000
```
