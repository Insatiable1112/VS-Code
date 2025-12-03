/* * validation.js
 * REQUIRED INTERACTIVITY: Form Validation
 * Checks if key fields are empty and if the email format is valid.
 */

function validateForm() {
    // 1. Get field values
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const interest = document.querySelector('input[name="interest"]:checked');
    
    let isValid = true; // Assume valid until a check fails
    
    // Clear previous error messages
    document.getElementById('emailError').textContent = '';

    // --- CHECK 1: Full Name is not empty ---
    if (fullName === "") {
        alert("Please enter your full name.");
        document.getElementById('fullName').focus();
        isValid = false;
        return isValid; // Exit early
    }

    // --- CHECK 2: Email format is valid ---
    // Simple regex pattern for basic email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
    
    if (email === "") {
        document.getElementById('emailError').textContent = 'Email address is required.';
        document.getElementById('email').focus();
        isValid = false;
        return isValid; // Exit early
    } else if (!emailPattern.test(email)) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address (e.g., user@example.com).';
        document.getElementById('email').focus();
        isValid = false;
        return isValid; // Exit early
    }

    // --- CHECK 3: Interest Level radio button is selected ---
    if (!interest) {
        alert("Please select your interest level (High or Medium).");
        isValid = false;
        return isValid; // Exit early
    }

    // If all checks pass:
    if (isValid) {
        alert("Pre-Registration Successful! Thank you for your interest in Bonsai.");
        // Returning 'true' allows the form to submit (or, in a real app, send data)
    }

    return isValid;
}