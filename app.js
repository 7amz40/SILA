function navigateToSignup() {
    console.log('Navigating to signup...');
    window.location.href = 'signup.html';
}

function investNow(projectName) {
    window.location.href = 'invest.html?project=' + encodeURIComponent(projectName);
}

async function checkAuth() {
    try {
        const response = await fetch('/api/auth/user');
        if (response.ok) {
            const user = await response.json();
            document.querySelectorAll('.auth-only').forEach(el => el.style.display = 'block');
            document.getElementById('login-link').style.display = 'none';
            if (document.getElementById('signup-link')) document.getElementById('signup-link').style.display = 'none';
            document.getElementById('logout-link').style.display = 'block';
            return user;
        } else {
            document.querySelectorAll('.auth-only').forEach(el => el.style.display = 'none');
            document.getElementById('login-link').style.display = 'block';
            if (document.getElementById('signup-link')) document.getElementById('signup-link').style.display = 'block';
            document.getElementById('logout-link').style.display = 'none';
        }
    } catch (error) {
        console.error('Auth check failed:', error);
    }
    return null;
}

document.addEventListener('DOMContentLoaded', checkAuth);
