const db = require('../config/db');

exports.applyForInternship = async (req, res) => {
    try {
        const { student_id, internship_id } = req.body;
        
        // Using the Stored Procedure created in MySQL
        await db.query('CALL ApplyForInternship(?, ?)', [student_id, internship_id]);
        
        res.status(201).json({ message: 'Application submitted successfully' });
    } catch (error) {
        if (error.sqlState === '45000') {
            // Custom error thrown from our Stored Procedure
            return res.status(400).json({ error: error.message });
        }
        res.status(500).json({ error: 'Database error', details: error.message });
    }
};

exports.getStudentApplications = async (req, res) => {
    try {
        const { studentId } = req.params;
        const query = `
            SELECT a.application_id, a.status, a.application_date, i.title, i.stipend, i.location, c.name as company_name
            FROM Applications a
            JOIN Internships i ON a.internship_id = i.internship_id
            JOIN Companies c ON i.company_id = c.company_id
            WHERE a.student_id = ?
            ORDER BY a.application_date DESC
        `;
        const [applications] = await db.query(query, [studentId]);
        res.json(applications);
    } catch (error) {
        res.status(500).json({ error: 'Database error', details: error.message });
    }
};

exports.getInternshipApplicants = async (req, res) => {
    try {
        const { internshipId } = req.params;
        const query = `
            SELECT a.application_id, a.status, a.application_date, s.student_id, s.name, s.email, s.skills, s.university
            FROM Applications a
            JOIN Students s ON a.student_id = s.student_id
            WHERE a.internship_id = ?
            ORDER BY a.application_date DESC
        `;
        const [applicants] = await db.query(query, [internshipId]);
        res.json(applicants);
    } catch (error) {
        res.status(500).json({ error: 'Database error', details: error.message });
    }
};

exports.updateApplicationStatus = async (req, res) => {
    try {
        const { applicationId } = req.params;
        const { status } = req.body; // 'Accepted' or 'Rejected'

        if (!['Accepted', 'Rejected', 'Pending'].includes(status)) {
            return res.status(400).json({ error: 'Invalid status' });
        }

        const [result] = await db.query('UPDATE Applications SET status = ? WHERE application_id = ?', [status, applicationId]);
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Application not found' });
        }

        res.json({ message: 'Application status updated successfully' });
    } catch (error) {
        res.status(500).json({ error: 'Database error', details: error.message });
    }
};
