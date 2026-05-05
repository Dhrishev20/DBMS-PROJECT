# Internship Finder System - DBMS Project

A complete full-stack Database Management System project built to demonstrate academic DBMS concepts including Normalization (up to BCNF), Stored Procedures, Functions, Triggers, Cursors, and Transaction Management.

## Tech Stack
- **Database:** MySQL 8.0+
- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (Glassmorphism UI)

## Folder Structure
- `/database`: Contains the `init.sql` schema and dummy data.
- `/backend`: Contains the Node.js API server, routing, controllers, and DB connection logic.
- `/frontend`: Contains the UI static files (`index.html`, dashboards, CSS, JS).
- `/docs`: Contains the `report.md` detailing the problem statement, ER diagrams, and normalization.

## How to Run Locally

### 1. Database Setup
1. Open MySQL Workbench.
2. Open the file `database/init.sql`.
3. Execute the script to create the `internship_db`, tables, procedures, triggers, and insert initial data.

### 2. Backend Setup
1. Navigate to the `backend` folder in your terminal:
   ```bash
   cd backend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` directory with your MySQL credentials:
   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=internship_db
   ```
4. Start the server:
   ```bash
   npm run dev
   ```
   The backend should now be running on `http://localhost:3000`.

### 3. Frontend Setup
1. Since the frontend uses Vanilla HTML/JS, you can simply use an extension like **Live Server** in VS Code, or open `frontend/index.html` directly in your browser.
2. For the best experience, host the `frontend` folder using a simple static server (e.g., `npx serve frontend`).

## Key DBMS Features Demonstrated
1. **Normalization:** Schema is normalized up to BCNF (see `docs/report.md`).
2. **Stored Procedures:** Used for applying to internships safely (`ApplyForInternship`).
3. **Transaction Management:** Handled within the `ApplyForInternship` procedure using `START TRANSACTION`, `COMMIT`, and `ROLLBACK`.
4. **Triggers:** Automatically logs status changes into `Application_Logs` via `AfterApplicationUpdate`.
5. **Functions:** Provides application counts via `GetApplicationCount` (callable from MySQL).
6. **Cursors:** Includes a cursor in `RejectOldApplications` to bulk update pending applications older than 30 days.
