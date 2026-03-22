// Wait for the DOM to fully load before running scripts
document.addEventListener('DOMContentLoaded', () => {
    
    // Level 1: Console Usage
    console.log("JavaScript initialized. DOM is fully loaded.");

    // ==========================================
    // Level 2: Dark/Light Mode Toggle + Bonus
    // ==========================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    
    // Check localStorage for a saved theme preference (Bonus feature)
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            // Toggle the dark-mode class on the body
            document.body.classList.toggle('dark-mode');
            
            // Determine current state to save in localStorage
            let theme = 'light';
            if (document.body.classList.contains('dark-mode')) {
                theme = 'dark';
            }
            
            localStorage.setItem('theme', theme);
            console.log(`Theme toggled. Current mode: ${theme}`);
        });
    }

    // ==========================================
    // Level 2: Interactive Navigation Menu
    // ==========================================
    const hamburgerBtn = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    if (hamburgerBtn && navMenu) {
        hamburgerBtn.addEventListener('click', () => {
            // Toggles the visibility of the mobile menu
            navMenu.classList.toggle('active');
            console.log("Mobile navigation menu toggled.");
        });
    }

    // ==========================================
    // Level 1: Button Interaction & Dynamic Text Update
    // ==========================================
    const interactionBtn = document.getElementById('interaction-btn');
    const dynamicHeading = document.getElementById('dynamic-heading');

    // Make sure these elements exist on the current page before adding event listeners
    if (interactionBtn && dynamicHeading) {
        interactionBtn.addEventListener('click', () => {
            // Update heading text
            dynamicHeading.textContent = "Welcome, Future Medical Professional!";
            
            // Change button appearance to show visual change
            interactionBtn.style.backgroundColor = "#28a745";
            interactionBtn.style.color = "white";
            interactionBtn.textContent = "Greeting Updated!";
            
            console.log("Dynamic text updated via button click.");
        });
    }

    // ==========================================
    // Level 2: Form Handling
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (event) => {
            // Prevent the default form submission (page refresh)
            event.preventDefault();
            console.log("Form submission intercepted.");

            // Gather inputs
            const nameInput = document.getElementById('name').value.trim();
            const emailInput = document.getElementById('email').value.trim();

            // Validate inputs
            if (nameInput === '' || emailInput === '') {
                formFeedback.textContent = "Error: Please fill in all fields.";
                formFeedback.style.color = "red";
                console.log("Validation failed: Empty fields detected.");
            } else {
                formFeedback.textContent = `Thank you, ${nameInput}. Your message has been sent successfully!`;
                formFeedback.style.color = "green";
                
                // Clear the form fields after successful validation
                contactForm.reset();
                console.log(`Form submitted successfully for user: ${nameInput}`);
            }
        });
    }
});