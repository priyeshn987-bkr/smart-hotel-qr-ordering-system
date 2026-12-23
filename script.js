// Feature 1: Dark / Light Mode Toggle
const themeToggleBtn = document.getElementById("themeToggle");
const bodyElement = document.body;

themeToggleBtn.addEventListener("click", function () {
    bodyElement.classList.toggle("dark-mode");

    if (bodyElement.classList.contains("dark-mode")) {
        themeToggleBtn.textContent = "☀️ Light Mode";
    } else {
        themeToggleBtn.textContent = "🌙 Dark Mode";
    }
});

// Feature 2: Contact Form Email Validation
const contactForm = document.getElementById("contactForm");
const emailInput = document.getElementById("guestEmail");
const emailError = document.getElementById("emailError");
const formSuccess = document.getElementById("formSuccess");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const emailValue = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formSuccess.textContent = "";

    if (emailValue === "") {
        emailError.textContent = "Error: Email address cannot be empty.";
        emailInput.classList.add("input-error");
    } else if (!emailPattern.test(emailValue)) {
        emailError.textContent = "Error: Please enter a valid email address (e.g., user@domain.com).";
        emailInput.classList.add("input-error");
    } else {
        emailError.textContent = "";
        emailInput.classList.remove("input-error");
        formSuccess.textContent = "Success! Your inquiry has been sent to the hotel support team.";
        contactForm.reset();
    }
});

// Feature 3: Back to Top Button on Scroll
const backToTopBtn = document.getElementById("backToTopBtn");

window.addEventListener("scroll", function () {
    if (window.scrollY > 250) {
        backToTopBtn.style.display = "block";
    } else {
        backToTopBtn.style.display = "none";
    }
});

backToTopBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});