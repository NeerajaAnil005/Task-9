// validation.js

const form = document.getElementById("registerForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirmPassword");

/* Reusable function to show error */
function showError(input, message) {
    const errorText = input.nextElementSibling;
    errorText.innerText = message;
    input.classList.add("error-input");
    input.classList.remove("success-input");
}

/* Reusable function to show success */
function showSuccess(input) {
    const errorText = input.nextElementSibling;
    errorText.innerText = "";
    input.classList.add("success-input");
    input.classList.remove("error-input");
}

/* Individual validation functions */
function validateName() {
    if (nameInput.value.trim() === "") {
        showError(nameInput, "Name is required");
        return false;
    }
    showSuccess(nameInput);
    return true;
}

function validateEmail() {
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!emailPattern.test(emailInput.value)) {
        showError(emailInput, "Enter a valid email");
        return false;
    }
    showSuccess(emailInput);
    return true;
}

function validatePassword() {
    if (passwordInput.value.length < 6) {
        showError(passwordInput, "Password must be at least 6 characters");
        return false;
    }
    showSuccess(passwordInput);
    return true;
}

function validateConfirmPassword() {
    if (confirmPasswordInput.value !== passwordInput.value) {
        showError(confirmPasswordInput, "Passwords do not match");
        return false;
    }
    showSuccess(confirmPasswordInput);
    return true;
}

/* Real-time validation */
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
passwordInput.addEventListener("blur", validatePassword);
confirmPasswordInput.addEventListener("blur", validateConfirmPassword);

/* Form submit validation */
form.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent submission

    const isValid =
        validateName() &
        validateEmail() &
        validatePassword() &
        validateConfirmPassword();

    if (isValid) {
        alert("Registration Successful!");
        form.reset();
    }
});
