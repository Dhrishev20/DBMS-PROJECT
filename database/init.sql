-- Database Creation
CREATE DATABASE IF NOT EXISTS internship_db;
USE internship_db;

-- 1. DDL: Create Tables

CREATE TABLE IF NOT EXISTS Students (
    student_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    skills TEXT,
    university VARCHAR(150),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS Companies (
    company_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    industry VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS Internships (
    internship_id INT AUTO_INCREMENT PRIMARY KEY,
    company_id INT NOT NULL,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    stipend DECIMAL(10, 2),
    location VARCHAR(100),
    posted_date DATE DEFAULT (CURRENT_DATE),
    FOREIGN KEY (company_id) REFERENCES Companies(company_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS Applications (
    application_id INT AUTO_INCREMENT PRIMARY KEY,
    student_id INT NOT NULL,
    internship_id INT NOT NULL,
    status ENUM('Pending', 'Accepted', 'Rejected') DEFAULT 'Pending',
    application_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES Students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (internship_id) REFERENCES Internships(internship_id) ON DELETE CASCADE,
    UNIQUE KEY unique_application (student_id, internship_id)
);

-- Table for logging status changes (used by Trigger)
CREATE TABLE IF NOT EXISTS Application_Logs (
    log_id INT AUTO_INCREMENT PRIMARY KEY,
    application_id INT,
    old_status VARCHAR(50),
    new_status VARCHAR(50),
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. DML: Insert Dummy Data

INSERT IGNORE INTO Students (name, email, password, skills, university) VALUES
('Alice Smith', 'alice@example.com', 'password123', 'Java, Spring Boot, MySQL', 'State University'),
('Bob Johnson', 'bob@example.com', 'password123', 'Python, Django, React', 'Tech Institute'),
('Charlie Brown', 'charlie@example.com', 'password123', 'HTML, CSS, JavaScript', 'Community College');

INSERT IGNORE INTO Companies (name, email, password, industry) VALUES
('TechCorp', 'hr@techcorp.com', 'password123', 'Software Development'),
('DataSys', 'jobs@datasys.com', 'password123', 'Data Analytics');

INSERT IGNORE INTO Internships (company_id, title, description, stipend, location) VALUES
(1, 'Backend Developer Intern', 'Work on our Node.js microservices.', 1500.00, 'Remote'),
(1, 'Frontend Developer Intern', 'Help build our React dashboard.', 1200.00, 'New York'),
(2, 'Data Analyst Intern', 'Analyze large datasets using Python and SQL.', 1800.00, 'San Francisco');

INSERT IGNORE INTO Applications (student_id, internship_id, status) VALUES
(1, 1, 'Pending'),
(2, 3, 'Accepted'),
(3, 2, 'Pending');

-- 3. Advanced SQL

DELIMITER //

-- A. Stored Procedure with Transaction Management
-- Purpose: Safely apply for an internship, ensuring no duplicates.
CREATE PROCEDURE ApplyForInternship(IN p_student_id INT, IN p_internship_id INT)
BEGIN
    DECLARE has_applied INT DEFAULT 0;
    
    -- Start Transaction
    START TRANSACTION;
    
    -- Check if already applied
    SELECT COUNT(*) INTO has_applied 
    FROM Applications 
    WHERE student_id = p_student_id AND internship_id = p_internship_id;
    
    IF has_applied > 0 THEN
        -- Rollback if applying again
        ROLLBACK;
        SIGNAL SQLSTATE '45000' SET MESSAGE_TEXT = 'Student has already applied for this internship.';
    ELSE
        -- Insert application
        INSERT INTO Applications (student_id, internship_id) 
        VALUES (p_student_id, p_internship_id);
        
        -- Commit Transaction
        COMMIT;
    END IF;
END //

-- B. Function
-- Purpose: Get the total number of applications for a specific internship
CREATE FUNCTION GetApplicationCount(p_internship_id INT) 
RETURNS INT
DETERMINISTIC
BEGIN
    DECLARE total_apps INT;
    SELECT COUNT(*) INTO total_apps FROM Applications WHERE internship_id = p_internship_id;
    RETURN total_apps;
END //

-- C. Trigger
-- Purpose: Log changes when an application status is updated (e.g., Pending -> Accepted)
CREATE TRIGGER AfterApplicationUpdate
AFTER UPDATE ON Applications
FOR EACH ROW
BEGIN
    IF OLD.status != NEW.status THEN
        INSERT INTO Application_Logs (application_id, old_status, new_status)
        VALUES (OLD.application_id, OLD.status, NEW.status);
    END IF;
END //

-- D. Cursor
-- Purpose: Iterate through all 'Pending' applications older than 30 days and mark them as 'Rejected' automatically.
CREATE PROCEDURE RejectOldApplications()
BEGIN
    DECLARE done INT DEFAULT FALSE;
    DECLARE cur_app_id INT;
    
    -- Declare Cursor
    DECLARE app_cursor CURSOR FOR 
        SELECT application_id 
        FROM Applications 
        WHERE status = 'Pending' AND application_date < NOW() - INTERVAL 30 DAY;
        
    -- Declare Continue Handler for Cursor
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = TRUE;
    
    -- Open Cursor
    OPEN app_cursor;
    
    read_loop: LOOP
        FETCH app_cursor INTO cur_app_id;
        
        IF done THEN
            LEAVE read_loop;
        END IF;
        
        -- Update each old application
        UPDATE Applications SET status = 'Rejected' WHERE application_id = cur_app_id;
    END LOOP;
    
    -- Close Cursor
    CLOSE app_cursor;
END //

DELIMITER ;
