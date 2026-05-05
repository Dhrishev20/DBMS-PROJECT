const db = require('../config/db');

exports.getAllInternships = async (req, res) => {
    try {
        const query = `
            SELECT i.*, c.name as company_name 
            FROM Internships i 
            JOIN Companies c ON i.company_id = c.company_id
            ORDER BY i.posted_date DESC
        `;
        const [internships] = await db.query(query);
        res.json(internships);
    } catch (error) {
        res.status(500).json({ error: 'Database error', details: error.message });
    }
};

exports.getCompanyInternships = async (req, res) => {
    try {
        const { companyId } = req.params;
        const [internships] = await db.query('SELECT * FROM Internships WHERE company_id = ? ORDER BY posted_date DESC', [companyId]);
        res.json(internships);
    } catch (error) {
        res.status(500).json({ error: 'Database error', details: error.message });
    }
};

exports.createInternship = async (req, res) => {
    try {
        const { company_id, title, description, stipend, location } = req.body;
        const [result] = await db.query(
            'INSERT INTO Internships (company_id, title, description, stipend, location) VALUES (?, ?, ?, ?, ?)',
            [company_id, title, description, stipend, location]
        );
        res.status(201).json({ message: 'Internship posted successfully', internshipId: result.insertId });
    } catch (error) {
        res.status(500).json({ error: 'Database error', details: error.message });
    }
};
