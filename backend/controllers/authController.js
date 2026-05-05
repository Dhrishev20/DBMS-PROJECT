const db = require('../config/db');

exports.registerStudent = async (req, res) => {
    try {
        const { name, email, password, skills, university } = req.body;
        // In a real app, hash the password using bcrypt here
        const [result] = await db.query(
            'INSERT INTO Students (name, email, password, skills, university) VALUES (?, ?, ?, ?, ?)',
            [name, email, password, skills, university]
        );
        res.status(201).json({ message: 'Student registered successfully', studentId: result.insertId });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email already exists' });
        }
        res.status(500).json({ error: 'Database error', details: error.message });
    }
};

exports.registerCompany = async (req, res) => {
    try {
        const { name, email, password, industry } = req.body;
        const [result] = await db.query(
            'INSERT INTO Companies (name, email, password, industry) VALUES (?, ?, ?, ?)',
            [name, email, password, industry]
        );
        res.status(201).json({ message: 'Company registered successfully', companyId: result.insertId });
    } catch (error) {
        if (error.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({ error: 'Email already exists' });
        }
        res.status(500).json({ error: 'Database error', details: error.message });
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password, type } = req.body; // type should be 'student' or 'company'
        let table = type === 'student' ? 'Students' : 'Companies';
        let idField = type === 'student' ? 'student_id' : 'company_id';

        const [users] = await db.query(`SELECT * FROM ${table} WHERE email = ? AND password = ?`, [email, password]);
        
        if (users.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = users[0];
        // In a real app, generate a JWT token here
        res.json({ 
            message: 'Login successful', 
            user: { 
                id: user[idField], 
                name: user.name, 
                email: user.email,
                type: type 
            } 
        });
    } catch (error) {
        res.status(500).json({ error: 'Database error', details: error.message });
    }
};
