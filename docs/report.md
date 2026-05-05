# DBMS Project Report: Internship Finder System

## 1. Introduction
The **Internship Finder System** is a centralized platform designed to bridge the gap between students seeking practical experience and companies looking for fresh talent. In the current landscape, students often rely on disjointed job portals, university bulletin boards, or word-of-mouth to find internships. Conversely, companies struggle with managing applications through fragmented email threads or disparate systems.

A robust Database Management System (DBMS) is essential for this platform. Unlike a file-based system, which suffers from data redundancy, inconsistency, and lack of concurrent access control, a DBMS ensures data integrity, fast querying, and secure transaction management. This project utilizes MySQL to maintain a structured, efficient, and scalable system for managing users, internships, and applications.

## 2. Problem Statement
*   **Students** face difficulties in discovering relevant internship opportunities in a centralized, easily searchable location. Tracking application statuses across different platforms is cumbersome.
*   **Companies** lack a streamlined, integrated system to post openings, filter through candidate profiles, and manage the application lifecycle efficiently.
*   **Systemic Needs**: There is a critical need for an efficient, consistent, and scalable database system that handles concurrent applications, maintains data integrity (e.g., preventing duplicate applications), and provides fast retrieval of complex relationships (e.g., matching student skills with internship requirements).

## 3. Objectives
*   **Design an Entity-Relationship (ER) model** to represent the core entities (Students, Companies, Internships, Applications) and their relationships.
*   **Convert the ER model into a relational schema** with clearly defined primary and foreign keys.
*   **Normalize the database** up to the Third Normal Form (3NF) / Boyce-Codd Normal Form (BCNF) to eliminate anomalies and redundancy.
*   **Implement the database using MySQL**, employing Data Definition Language (DDL) and Data Manipulation Language (DML).
*   **Utilize PL/SQL-like features** (Stored Procedures, Functions, Triggers, Cursors) to encapsulate business logic within the database layer.
*   **Maintain data consistency** using constraints (UNIQUE, CHECK) and transaction management strategies (COMMIT, ROLLBACK) to ensure ACID properties.

## 4. Scope
The project encompasses the following modules:
*   **Student Module**: Registration, login, profile management, internship search, application submission, and application status tracking.
*   **Company Module**: Registration, login, profile management, posting internships, reviewing applicants, and updating application statuses (Accept/Reject).
*   **Admin Module (Conceptual)**: Overseeing user activities and managing system data (omitted from implementation for brevity).
*   The primary focus is on the backend database design and logic, supplemented by a functional API and frontend interface to demonstrate the database operations.

## 5. Proposed System
*   **Students**: Can securely register and log in. They can browse available internships, view details, apply to them with a single click, and view a dashboard tracking their application statuses.
*   **Companies**: Can register and log in to a dashboard where they can create new internship listings specifying title, description, stipend, and location. They can view a list of students who have applied to their postings and update the application status.

## 6. Database Design

### ER Diagram

```mermaid
erDiagram
    STUDENT {
        int student_id PK
        string name
        string email
        string password
        string skills
        string university
    }
    COMPANY {
        int company_id PK
        string name
        string email
        string password
        string industry
    }
    INTERNSHIP {
        int internship_id PK
        int company_id FK
        string title
        string description
        decimal stipend
        string location
        date posted_date
    }
    APPLICATION {
        int application_id PK
        int student_id FK
        int internship_id FK
        string status
        date application_date
    }

    COMPANY ||--o{ INTERNSHIP : "posts"
    STUDENT ||--o{ APPLICATION : "submits"
    INTERNSHIP ||--o{ APPLICATION : "receives"
```

### Relational Schema

1.  **Students**(`student_id` PK, `name`, `email` UNIQUE, `password`, `skills`, `university`)
2.  **Companies**(`company_id` PK, `name`, `email` UNIQUE, `password`, `industry`)
3.  **Internships**(`internship_id` PK, `company_id` FK, `title`, `description`, `stipend`, `location`, `posted_date`)
    *   *Foreign Key*: `company_id` references `Companies(company_id)` ON DELETE CASCADE
4.  **Applications**(`application_id` PK, `student_id` FK, `internship_id` FK, `status`, `application_date`)
    *   *Foreign Keys*: `student_id` references `Students(student_id)` ON DELETE CASCADE, `internship_id` references `Internships(internship_id)` ON DELETE CASCADE
    *   *Constraint*: UNIQUE(`student_id`, `internship_id`) to prevent multiple applications by the same student for the same internship.

## 7. Normalization

### First Normal Form (1NF)
A relation is in 1NF if it contains only atomic values and each attribute contains only a single value from its pre-defined domain.
*   **Analysis**: In the proposed schema, `skills` in the `Students` table might be seen as multi-valued (e.g., "Java, Python, SQL"). For strict 1NF, this should ideally be moved to a separate table `Student_Skills(student_id, skill)`. However, for simplicity in this project, we assume `skills` is a single atomic string (e.g., a comma-separated text field), or we acknowledge this minor deviation. All other attributes (name, email, title, etc.) are atomic. The schema is practically in 1NF.

### Second Normal Form (2NF)
A relation is in 2NF if it is in 1NF and all non-key attributes are fully functionally dependent on the primary key.
*   **Analysis**: Our tables all have single-attribute primary keys (`student_id`, `company_id`, `internship_id`, `application_id`). Therefore, partial dependency (where a non-prime attribute depends on only part of a composite primary key) is impossible. The tables are in 2NF.

### Third Normal Form (3NF) & Boyce-Codd Normal Form (BCNF)
A relation is in 3NF if it is in 2NF and has no transitive functional dependencies (i.e., a non-prime attribute determining another non-prime attribute). BCNF is a stricter version where every determinant must be a candidate key.
*   **Analysis**:
    *   **Students**: `student_id` -> `name`, `email`, `password`, `skills`, `university`. No transitive dependencies. (In BCNF).
    *   **Companies**: `company_id` -> `name`, `email`, `password`, `industry`. No transitive dependencies. (In BCNF).
    *   **Internships**: `internship_id` -> `company_id`, `title`, `description`, `stipend`, `location`, `posted_date`. No transitive dependencies. (In BCNF).
    *   **Applications**: `application_id` -> `student_id`, `internship_id`, `status`, `application_date`. No transitive dependencies. (In BCNF).
*   The schema is normalized to 3NF/BCNF.

## 8. Database Implementation & Transaction Management
The implementation utilizes MySQL. Advanced concepts implemented include:
*   **Stored Procedures**: Used to encapsulate the logic for applying to an internship, ensuring data validation before insertion.
*   **Functions**: Used to calculate derived data, such as the total number of applications for a specific internship.
*   **Triggers**: Used to enforce business rules automatically, e.g., logging or updating timestamps when an application status changes.
*   **Transactions**: Ensure ACID properties. For instance, creating an application involves checking constraints and inserting data. This is wrapped in a transaction (`START TRANSACTION`, `COMMIT`, `ROLLBACK` on error).

## 9. Tech Stack
*   **Database Engine**: MySQL 8.0+
*   **Backend Server**: Node.js with Express.js
*   **Database Driver**: `mysql2` (Promise-based for async/await)
*   **Frontend**: HTML5, CSS3, Vanilla JavaScript
