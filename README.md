# EduShare - Full Stack Web Application

## 📌 Project Overview
EduShare is a community-driven academic resource platform where students can upload and access study notes. The system follows a moderated workflow (Pending → Approved) managed by an Admin.

---

## 🚀 Technology Stack
- Frontend: HTML5, Bootstrap 5, JavaScript
- Backend: Node.js, Express.js
- Database: MySQL (Relational Database)
- Authentication: Express Session
- File Handling: Multer
- Version Control: Git & GitHub

---

## ⚙️ Features
- Upload study notes (PDF/JPG/PNG)
- Categorized notes (Computer Science, Physics, Mathematics)
- Sidebar filtering system
- Admin login protection
- Approve/Delete notes
- Full CRUD operations
- Secure file deletion from server

---

## 🔐 Admin Credentials
Username: admin  
Password: admin123

---

## 🛠️ Setup Instructions

1. Clone repository
2. Run `npm install`
3. Create MySQL database
4. Configure `.env` file
5. Run `node server.js`

---

## 📂 Database Schema
Tables:
- users
- subjects
- notes

Includes primary keys and foreign keys.

---

## 🎯 CRUD Operations
- Create: Upload Note
- Read: View Approved Notes
- Update: Approve Note
- Delete: Delete Note (Database + Physical File)

---

## 👨‍💻 Developed For
Web Engineering Lab Semester Project
