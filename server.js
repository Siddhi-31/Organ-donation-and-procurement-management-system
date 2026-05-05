const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── Database Connection ────────────────────────────────────────────────────
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',       // change to your MySQL username
  password: 'siddhi',       // change to your MySQL password
  database: 'organ_donation_db'
});

db.connect(err => {
  if (err) {
    console.error('❌ DB connection failed:', err.message);
    process.exit(1);
  }
  console.log('✅ Connected to MySQL database.');
});

// ─── USER Routes ────────────────────────────────────────────────────────────
app.get('/api/users', (req, res) => {
  db.query('SELECT * FROM user', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post('/api/users', (req, res) => {
  const { name, address, dob } = req.body;
  if (!name || !address || !dob)
    return res.status(400).json({ error: 'Name, Address, and DOB are required.' });

  db.query(
    'INSERT INTO user (Name, Address, DOB) VALUES (?, ?, ?)',
    [name, address, dob],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'User registered!', id: result.insertId });
    }
  );
});

// ─── PATIENT Routes ─────────────────────────────────────────────────────────
app.get('/api/patients', (req, res) => {
  const sql = `
    SELECT p.Patient_ID, u.Name, u.DOB, p.Organ_Required, p.Reason_For_Procurement
    FROM patient p JOIN user u ON p.User_ID = u.User_ID`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post('/api/patients', (req, res) => {
  const { user_id, organ_required, reason } = req.body;
  if (!user_id || !organ_required || !reason)
    return res.status(400).json({ error: 'All fields are required.' });

  db.query(
    'INSERT INTO patient (User_ID, Organ_Required, Reason_For_Procurement) VALUES (?, ?, ?)',
    [user_id, organ_required, reason],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Patient registered!', id: result.insertId });
    }
  );
});

// ─── DONOR Routes ───────────────────────────────────────────────────────────
app.get('/api/donors', (req, res) => {
  const sql = `
    SELECT d.Donor_ID, u.Name, u.DOB, d.Organ_Donated, d.Reason_For_Donation
    FROM donor d JOIN user u ON d.User_ID = u.User_ID`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post('/api/donors', (req, res) => {
  const { user_id, organ_donated, reason } = req.body;
  if (!user_id || !organ_donated || !reason)
    return res.status(400).json({ error: 'All fields are required.' });

  db.query(
    'INSERT INTO donor (User_ID, Organ_Donated, Reason_For_Donation) VALUES (?, ?, ?)',
    [user_id, organ_donated, reason],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Donor registered!', id: result.insertId });
    }
  );
});

// ─── ORGANIZATION Routes ─────────────────────────────────────────────────────
app.get('/api/organizations', (req, res) => {
  db.query('SELECT * FROM organization', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post('/api/organizations', (req, res) => {
  const { org_name, location, government_approved } = req.body;
  if (!org_name || !location)
    return res.status(400).json({ error: 'Org name and location are required.' });

  db.query(
    'INSERT INTO organization (Org_Name, Location, Government_Approved) VALUES (?, ?, ?)',
    [org_name, location, government_approved ? 1 : 0],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Organization added!', id: result.insertId });
    }
  );
});

// ─── DOCTOR Routes ───────────────────────────────────────────────────────────
app.get('/api/doctors', (req, res) => {
  const sql = `
    SELECT d.Doctor_ID, d.Name, d.Specialization, o.Org_Name
    FROM doctor d LEFT JOIN organization o ON d.Organization_ID = o.Organization_ID`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post('/api/doctors', (req, res) => {
  const { name, specialization, organization_id } = req.body;
  if (!name || !specialization)
    return res.status(400).json({ error: 'Name and specialization are required.' });

  db.query(
    'INSERT INTO doctor (Name, Specialization, Organization_ID) VALUES (?, ?, ?)',
    [name, specialization, organization_id || null],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Doctor added!', id: result.insertId });
    }
  );
});

// ─── TRANSPLANT Routes ───────────────────────────────────────────────────────
app.get('/api/transplants', (req, res) => {
  const sql = `
    SELECT
      t.Transplant_ID,
      pu.Name   AS Patient_Name,
      p.Organ_Required,
      du.Name   AS Donor_Name,
      d.Organ_Donated,
      doc.Name  AS Doctor_Name,
      doc.Specialization,
      o.Org_Name,
      t.Transplant_Date,
      t.Status
    FROM transplant t
    JOIN patient p   ON t.Patient_ID = p.Patient_ID
    JOIN user pu     ON p.User_ID    = pu.User_ID
    JOIN donor d     ON t.Donor_ID   = d.Donor_ID
    JOIN user du     ON d.User_ID    = du.User_ID
    JOIN doctor doc  ON t.Doctor_ID  = doc.Doctor_ID
    LEFT JOIN organization o ON doc.Organization_ID = o.Organization_ID
    ORDER BY t.Transplant_Date DESC`;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

app.post('/api/transplants', (req, res) => {
  const { patient_id, donor_id, doctor_id, transplant_date, status } = req.body;
  if (!patient_id || !donor_id || !doctor_id || !transplant_date || !status)
    return res.status(400).json({ error: 'All fields are required.' });

  db.query(
    'INSERT INTO transplant (Patient_ID, Donor_ID, Doctor_ID, Transplant_Date, Status) VALUES (?, ?, ?, ?, ?)',
    [patient_id, donor_id, doctor_id, transplant_date, status],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Transplant record added!', id: result.insertId });
    }
  );
});

// ─── Start Server ─────────────────────────────────────────────────────────
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
