document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('webinar-form');
    const emailField = document.getElementById('q5');
    const errorDisplay = document.getElementById('email-error');
    const successDisplay = document.getElementById('success-message');

    const blockedServers = ['gmail.com', 'outlook.com', 'hotmail.com', 'yahoo.com', 'aol.com', 'icloud.com'];

    // Real-time B2B Validation
    emailField.addEventListener('blur', () => {
        const val = emailField.value.toLowerCase().trim();
        const isConsumer = blockedServers.some(domain => val.endsWith(domain));

        if (isConsumer && val !== "") {
            emailField.style.borderColor = '#f25022';
            errorDisplay.style.display = 'block';
        } else {
            emailField.style.borderColor = '#ddd';
            errorDisplay.style.display = 'none';
        }
    });

    // Form Submission Handling
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Stop the white screen

        const val = emailField.value.toLowerCase().trim();
        if (blockedServers.some(domain => val.endsWith(domain))) {
            emailField.focus();
            return;
        }

        // THE FIX: Clear the inputs but keep the form visible
        form.reset();

        // Reset styles (removes the blue border from the focused button)
        document.activeElement.blur();

        // Show the message at the bottom
        successDisplay.style.display = 'block';

        // Optional: Hide the message after 5 seconds so the form looks fresh
        setTimeout(() => {
            successDisplay.style.display = 'none';
        }, 5000);
    });
});