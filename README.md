# PharmaPulse AI

Full-stack RBAC web app for pharma collaboration between Admin, Doctors, and Medical Representatives.

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js + Express
- Database: MongoDB + Mongoose
- Auth: JWT + bcrypt
- Email: Nodemailer + Gmail App Password

## Features
- Default admin auto-seeding (`admin@gmail.com` / `admin123`) on first server start.
- RBAC with `admin`, `doctor`, and `mr` roles.
- Self-registration for Doctor/MR with admin approval workflow.
- Admin can approve/reject pending users and manage users.
- MR can add drugs and trigger email notifications to matching doctors.
- Doctors can view specialization-targeted drugs and provide feedback.

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure env:
   ```bash
   cp .env.example .env
   ```
3. Update `.env` values (`MONGO_URI`, `JWT_SECRET`, `EMAIL`, `PASS`).
4. Run app:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5000`.

## Folder Structure
```
pharmapulse-ai/
├── config/
├── middleware/
├── models/
├── routes/
├── services/
├── public/
│   ├── css/
│   ├── js/
│   └── pages/
├── server.js
├── package.json
└── .env.example
```
