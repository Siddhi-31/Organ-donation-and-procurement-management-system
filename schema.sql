-- ============================================================
--  Organ Donation Management System — Database Schema
-- ============================================================

CREATE DATABASE IF NOT EXISTS organ_donation_db;
USE organ_donation_db;

-- 1. User
CREATE TABLE IF NOT EXISTS user (
  User_ID   INT AUTO_INCREMENT PRIMARY KEY,
  Name      VARCHAR(100) NOT NULL,
  Address   VARCHAR(255) NOT NULL,
  DOB       DATE         NOT NULL
);

-- 2. Patient
CREATE TABLE IF NOT EXISTS patient (
  Patient_ID              INT AUTO_INCREMENT PRIMARY KEY,
  User_ID                 INT          NOT NULL,
  Organ_Required          VARCHAR(100) NOT NULL,
  Reason_For_Procurement  TEXT         NOT NULL,
  FOREIGN KEY (User_ID) REFERENCES user(User_ID) ON DELETE CASCADE
);

-- 3. Donor
CREATE TABLE IF NOT EXISTS donor (
  Donor_ID            INT AUTO_INCREMENT PRIMARY KEY,
  User_ID             INT          NOT NULL,
  Organ_Donated       VARCHAR(100) NOT NULL,
  Reason_For_Donation TEXT         NOT NULL,
  FOREIGN KEY (User_ID) REFERENCES user(User_ID) ON DELETE CASCADE
);

-- 4. Organization
CREATE TABLE IF NOT EXISTS organization (
  Organization_ID    INT AUTO_INCREMENT PRIMARY KEY,
  Org_Name           VARCHAR(150) NOT NULL,
  Location           VARCHAR(255) NOT NULL,
  Government_Approved TINYINT(1)  DEFAULT 0
);

-- 5. Doctor
CREATE TABLE IF NOT EXISTS doctor (
  Doctor_ID       INT AUTO_INCREMENT PRIMARY KEY,
  Name            VARCHAR(100) NOT NULL,
  Specialization  VARCHAR(100) NOT NULL,
  Organization_ID INT,
  FOREIGN KEY (Organization_ID) REFERENCES organization(Organization_ID) ON DELETE SET NULL
);

-- 6. Transplant
CREATE TABLE IF NOT EXISTS transplant (
  Transplant_ID   INT AUTO_INCREMENT PRIMARY KEY,
  Patient_ID      INT         NOT NULL,
  Donor_ID        INT         NOT NULL,
  Doctor_ID       INT         NOT NULL,
  Transplant_Date DATE        NOT NULL,
  Status          ENUM('Scheduled','Completed','Failed','Cancelled') DEFAULT 'Scheduled',
  FOREIGN KEY (Patient_ID) REFERENCES patient(Patient_ID),
  FOREIGN KEY (Donor_ID)   REFERENCES donor(Donor_ID),
  FOREIGN KEY (Doctor_ID)  REFERENCES doctor(Doctor_ID)
);

-- ── Sample Data ──────────────────────────────────────────────
INSERT INTO user (Name, Address, DOB) VALUES
  ('Arun Kumar',   '12 Gandhi St, Chennai',    '1990-05-14'),
  ('Priya Sharma', '45 MG Road, Bengaluru',     '1985-09-22'),
  ('Vikram Nair',  '8 Marine Drive, Mumbai',    '1978-03-11'),
  ('Sneha Reddy',  '33 Jubilee Hills, Hyderabad','1995-12-01');

INSERT INTO organization (Org_Name, Location, Government_Approved) VALUES
  ('Apollo Hospitals',    'Chennai',   1),
  ('AIIMS',               'New Delhi', 1),
  ('Manipal Health',      'Bengaluru', 1);

INSERT INTO doctor (Name, Specialization, Organization_ID) VALUES
  ('Dr. Ramesh Iyer',   'Transplant Surgery', 1),
  ('Dr. Kavita Menon',  'Nephrology',         2),
  ('Dr. Suresh Pillai', 'Cardiothoracic',     3);

INSERT INTO patient (User_ID, Organ_Required, Reason_For_Procurement) VALUES
  (1, 'Kidney', 'Chronic renal failure stage 5'),
  (2, 'Heart',  'Dilated cardiomyopathy');

INSERT INTO donor (User_ID, Organ_Donated, Reason_For_Donation) VALUES
  (3, 'Kidney', 'Voluntary living donation'),
  (4, 'Heart',  'Brain-dead cadaveric donor');

INSERT INTO transplant (Patient_ID, Donor_ID, Doctor_ID, Transplant_Date, Status) VALUES
  (1, 1, 1, '2024-11-20', 'Completed'),
  (2, 2, 3, '2025-01-15', 'Completed');
