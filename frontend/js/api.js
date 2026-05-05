const API_URL = 'http://localhost:3000/api';

const api = {
    // Auth
    login: async (email, password, type) => {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, type })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Login failed');
        return data;
    },
    
    registerStudent: async (studentData) => {
        const response = await fetch(`${API_URL}/auth/register/student`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(studentData)
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Registration failed');
        return data;
    },

    registerCompany: async (companyData) => {
        const response = await fetch(`${API_URL}/auth/register/company`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(companyData)
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Registration failed');
        return data;
    },

    // Internships
    getAllInternships: async () => {
        const response = await fetch(`${API_URL}/internships`);
        if (!response.ok) throw new Error('Failed to fetch internships');
        return response.json();
    },

    getCompanyInternships: async (companyId) => {
        const response = await fetch(`${API_URL}/internships/company/${companyId}`);
        if (!response.ok) throw new Error('Failed to fetch company internships');
        return response.json();
    },

    createInternship: async (internshipData) => {
        const response = await fetch(`${API_URL}/internships`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(internshipData)
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Failed to post internship');
        return data;
    },

    // Applications
    applyForInternship: async (studentId, internshipId) => {
        const response = await fetch(`${API_URL}/applications/apply`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ student_id: studentId, internship_id: internshipId })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Failed to apply');
        return data;
    },

    getStudentApplications: async (studentId) => {
        const response = await fetch(`${API_URL}/applications/student/${studentId}`);
        if (!response.ok) throw new Error('Failed to fetch applications');
        return response.json();
    },

    getInternshipApplicants: async (internshipId) => {
        const response = await fetch(`${API_URL}/applications/internship/${internshipId}`);
        if (!response.ok) throw new Error('Failed to fetch applicants');
        return response.json();
    },

    updateApplicationStatus: async (applicationId, status) => {
        const response = await fetch(`${API_URL}/applications/${applicationId}/status`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || 'Failed to update status');
        return data;
    }
};
