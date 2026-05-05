// Auth Management
const Auth = {
    setSession: (user) => {
        localStorage.setItem('user', JSON.stringify(user));
    },
    
    getSession: () => {
        const user = localStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    },
    
    clearSession: () => {
        localStorage.removeItem('user');
        window.location.href = 'index.html';
    },

    requireAuth: (type) => {
        const user = Auth.getSession();
        if (!user) {
            window.location.href = 'login.html';
            return null;
        }
        if (type && user.type !== type) {
            window.location.href = 'index.html';
            return null;
        }
        return user;
    }
};

// UI Utilities
const UI = {
    showError: (message) => {
        alert(`Error: ${message}`);
    },
    
    showSuccess: (message) => {
        alert(`Success: ${message}`);
    },
    
    formatDate: (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    },

    formatCurrency: (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    }
};

// Setup Navigation based on auth state
document.addEventListener('DOMContentLoaded', () => {
    const user = Auth.getSession();
    const navRight = document.getElementById('nav-right');
    
    if (navRight) {
        if (user) {
            const dashboardLink = user.type === 'student' ? 'student-dashboard.html' : 'company-dashboard.html';
            navRight.innerHTML = `
                <a href="${dashboardLink}" class="nav-link">Dashboard</a>
                <span class="nav-link">| Hello, ${user.name}</span>
                <a href="#" onclick="Auth.clearSession()" class="btn btn-outline" style="margin-left: 10px; padding: 0.25rem 1rem;">Logout</a>
            `;
        } else {
            navRight.innerHTML = `
                <a href="login.html" class="nav-link">Login</a>
                <a href="register.html" class="btn btn-primary">Sign Up</a>
            `;
        }
    }
});
