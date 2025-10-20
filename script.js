document.getElementById("contactForm").addEventListener("submit", function (event) {
    event.preventDefault();

    // Clear old errors
    clearErrors();

    let isValid = true;

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // Validation
    if (!emailPattern.test(email)) {
        showError("emailError", "Please enter a valid email address.");
        isValid = false;
    }
 
  
    const formMessage = document.getElementById("formMessage");
    if (isValid) {
        formMessage.textContent = "Form submitted successfully!";
        formMessage.className = "form-message success";
        document.getElementById("contactForm").reset();
    } else {
        formMessage.textContent = "Please correct the errors below.";
        formMessage.className = "form-message error";
    }
});

function showError(id, message) {
    const el = document.getElementById(id);
    el.textContent = message;
}

function clearErrors() {
    const errors = document.querySelectorAll(".error-text");
    errors.forEach(el => el.textContent = "");
}
