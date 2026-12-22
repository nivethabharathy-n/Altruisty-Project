// Modal Elements
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const forgotPasswordModal = document.getElementById('forgotPasswordModal');
const modals = [loginModal, signupModal, forgotPasswordModal];

// Button Elements
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const forgotPassword = document.getElementById('forgotPassword');
const closeButtons = document.querySelectorAll('.close');

// Form Elements
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const resetPasswordForm = document.getElementById('resetPasswordForm');

// Main Navigation Buttons
const startCodingBtn = document.getElementById('startCodingBtn');
const startChallengeBtn = document.getElementById('startChallengeBtn');
const learnBasicsBtn = document.getElementById('learnBasicsBtn');
const leaderboardBtn = document.getElementById('leaderboardBtn');

// Modal Control Functions
function openModal(modal) {
    closeAllModals();
    modal.style.display = 'block';
}

function closeAllModals() {
    modals.forEach(modal => modal.style.display = 'none');
}

// Event Listeners
loginBtn.addEventListener('click', () => openModal(loginModal));
signupBtn.addEventListener('click', () => openModal(signupModal));
forgotPassword.addEventListener('click', (e) => {
    e.preventDefault();
    openModal(forgotPasswordModal);
});

closeButtons.forEach(button => {
    button.addEventListener('click', closeAllModals);
});

window.addEventListener('click', (e) => {
    modals.forEach(modal => {
        if (e.target === modal) {
            closeAllModals();
        }
    });
});

// Form Submissions
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = loginForm.querySelector('input[type="email"]').value;
    const password = loginForm.querySelector('input[type="password"]').value;
    
    // Add your login validation logic here
    console.log('Login attempt:', { email, password });
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = {
        name: signupForm.querySelector('input[type="text"]').value,
        email: signupForm.querySelector('input[type="email"]').value,
        password: signupForm.querySelectorAll('input[type="password"]')[0].value,
        confirmPassword: signupForm.querySelectorAll('input[type="password"]')[1].value
    };
    
    // Add your signup validation logic here
    console.log('Signup attempt:', formData);
});

resetPasswordForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = resetPasswordForm.querySelector('input[type="email"]').value;
    
    // Add your password reset logic here
    console.log('Password reset requested for:', email);
});

// Google Sign In/Up
document.getElementById('googleSignIn').addEventListener('click', () => {
    // Add your Google Sign In logic here
    console.log('Google Sign In clicked');
});

document.getElementById('googleSignUp').addEventListener('click', () => {
    // Add your Google Sign Up logic here
    console.log('Google Sign Up clicked');
});

// Main Navigation Button Actions
startCodingBtn.addEventListener('click', () => {
    // Add your start coding logic here
    console.log('Start Coding clicked');
});

startChallengeBtn.addEventListener('click', () => {
    // Add your start challenge logic here
    console.log('Start Challenge clicked');
});

learnBasicsBtn.addEventListener('click', () => {
    // Add your learn basics logic here
    console.log('Learn Basics clicked');
});

leaderboardBtn.addEventListener('click', () => {
    // Add your leaderboard logic here
    console.log('Leaderboard clicked');
});