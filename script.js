// Modal functionality
const modals = document.querySelectorAll('.modal');
const loginLink = document.getElementById('login-link');
const signupLink = document.getElementById('signup-link');
const customBtn = document.getElementById('custom-btn');
const premadeBtn = document.getElementById('premade-btn');
const closeButtons = document.querySelectorAll('.close');

const API_URL = 'http://localhost:3000/api';

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal() {
    modals.forEach(modal => modal.style.display = 'none');
}

loginLink.addEventListener('click', (e) => {
    e.preventDefault();
    openModal('login-modal');
});
signupLink.addEventListener('click', (e) => {
    e.preventDefault();
    openModal('signup-modal');
});
customBtn.addEventListener('click', () => openModal('custom-modal'));
premadeBtn.addEventListener('click', () => openModal('premade-modal'));

closeButtons.forEach(btn => btn.addEventListener('click', closeModal));

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModal();
    }
});

// Form submissions
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const customForm = document.getElementById('custom-form');
const contactForm = document.getElementById('contact-form');

// Sign Up
signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    
    try {
        const response = await fetch(`${API_URL}/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert('Sign up successful! You can now log in.');
            signupForm.reset();
            closeModal();
        } else {
            alert('Error: ' + data.message);
        }
    } catch (err) {
        alert('Error: Could not connect to server. Make sure server is running on port 3000.');
        console.error(err);
    }
});

// Login
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        
        if (data.success) {
            localStorage.setItem('user', JSON.stringify(data.user));
            alert(`Welcome back, ${data.user.name}!`);
            loginForm.reset();
            closeModal();
        } else {
            alert('Error: ' + data.message);
        }
    } catch (err) {
        alert('Error: Could not connect to server. Make sure server is running on port 3000.');
        console.error(err);
    }
});

// Custom Website Request
customForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('custom-name').value;
    const email = document.getElementById('custom-email').value;
    const description = document.getElementById('custom-description').value;
    
    try {
        const response = await fetch(`${API_URL}/request`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, description })
        });
        
        const data = await response.json();
        
        if (data.success) {
            alert(data.message);
            customForm.reset();
            closeModal();
        } else {
            alert('Error: ' + data.message);
        }
    } catch (err) {
        alert('Error: Could not connect to server. Make sure server is running on port 3000.');
        console.error(err);
    }
});

// Contact Form
contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value;
    const email = document.getElementById('contact-email').value;
    const message = document.getElementById('contact-message').value;
    
    // For contact, we can just show a message (add to database later if needed)
    alert('Thank you for your message! We will contact you soon at ' + email);
    contactForm.reset();
});

// Buy buttons for pre-made websites
const buyButtons = document.querySelectorAll('.buy-btn');
buyButtons.forEach(btn => {
    btn.addEventListener('click', async (e) => {
        const item = e.target.closest('.premade-item');
        const title = item.querySelector('h3').textContent;
        const price = item.querySelector('.price').textContent.replace('$', '');
        
        const email = prompt('Enter your email to complete purchase:');
        if (!email) return;
        
        try {
            const response = await fetch(`${API_URL}/purchase`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    email, 
                    website_name: title, 
                    price: parseFloat(price)
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                alert(data.message);
                closeModal();
            } else {
                alert('Error: ' + data.message);
            }
        } catch (err) {
            alert('Error: Could not connect to server. Make sure server is running on port 3000.');
            console.error(err);
        }
    });
});

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && !href.includes('login') && !href.includes('signup')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});