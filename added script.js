
const form = document.getElementById("contactForm");

const fields = [
    "name",
    "email",
    "phone",
    "subject",
    "message"
];

// Validate the form when submitted
form.addEventListener("submit", function(event) {
    event.preventDefault();

    let isValid = true;

    document.getElementById("successMessage").textContent = "";

    fields.forEach(function(field) {
        const input = document.getElementById(field);
        const error = document.getElementById(field + "Error");

        error.textContent = "";

        if (input.value.trim() === "") {
            error.textContent = "This field is required.";
            isValid = false;
        }
    });

    // Check email format
    const email = document.getElementById("email");
    const emailError = document.getElementById("emailError");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.value.trim() !== "" &&
        !emailPattern.test(email.value.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        isValid = false;
    }

    // Check phone number format
    const phone = document.getElementById("phone");
    const phoneError = document.getElementById("phoneError");

    const phonePattern = /^[0-9()+\-\s]{7,20}$/;

    if (phone.value.trim() !== "" &&
        !phonePattern.test(phone.value.trim())) {
        phoneError.textContent = "Please enter a valid phone number.";
        isValid = false;
    }

    if (isValid) {
        document.getElementById("successMessage").textContent =
            "Your form was completed successfully!";

        form.reset();
    }
});

// Clear errors automatically while the user types
fields.forEach(function(field) {
    const input = document.getElementById(field);
    const error = document.getElementById(field + "Error");

    input.addEventListener("input", function() {
        error.textContent = "";
        document.getElementById("successMessage").textContent = "";
    });
});

// Fetch advice from a free public API
const adviceButton = document.getElementById("adviceButton");

adviceButton.addEventListener("click", function() {
    const result = document.getElementById("adviceResult");
    const apiError = document.getElementById("apiError");

    result.textContent = "Loading advice...";
    apiError.textContent = "";

    fetch("https://api.adviceslip.com/advice")
        .then(function(response) {
            if (!response.ok) {
                throw new Error("Unable to get advice.");
            }

            return response.json();
        })
        .then(function(data) {
            result.textContent = data.slip.advice;
        })
        .catch(function(error) {
            result.textContent = "";
            apiError.textContent =
                "Sorry, advice could not be loaded. Please try again.";
            console.error(error);
        });
});
