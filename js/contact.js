// contact.js - runs on the Contact page
// Form validation for the "Send us a message" form

const form = document.getElementById("contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const successMessage = document.getElementById("form-success");
const failedMessage = document.getElementById("form-failed");

// Turn off the browser's own pop-up messages, because the messages below are used instead
form.noValidate = true;

// Shows an error under a field (or clears it when the text is empty)
function setError(input, text) {
  const errorBox = document.getElementById(input.id + "-error");
  errorBox.textContent = text;
  input.classList.toggle("invalid", text !== "");
  input.setAttribute("aria-invalid", text !== "");
}

// Each function checks one field and returns true if it is valid
function validateName() {
  const value = nameInput.value.trim();
  if (value === "") {
    setError(nameInput, "Please enter your name.");
    return false;
  }
  if (value.length < 2) {
    setError(nameInput, "Your name must be at least 2 characters.");
    return false;
  }
  setError(nameInput, "");
  return true;
}

function validateEmail() {
  const value = emailInput.value.trim();
  // Simple pattern: some text, an @, some text, a dot, some text
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (value === "") {
    setError(emailInput, "Please enter your email address.");
    return false;
  }
  if (!emailPattern.test(value)) {
    setError(emailInput, "Please enter a valid email, for example name@example.com.");
    return false;
  }
  setError(emailInput, "");
  return true;
}

function validateMessage() {
  const value = messageInput.value.trim();
  if (value === "") {
    setError(messageInput, "Please enter your message.");
    return false;
  }
  if (value.length < 10) {
    setError(messageInput, "Your message must be at least 10 characters.");
    return false;
  }
  setError(messageInput, "");
  return true;
}

// Check each field when the user leaves it, and again while fixing a mistake
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
messageInput.addEventListener("blur", validateMessage);
nameInput.addEventListener("input", function () { if (nameInput.classList.contains("invalid")) validateName(); });
emailInput.addEventListener("input", function () { if (emailInput.classList.contains("invalid")) validateEmail(); });
messageInput.addEventListener("input", function () { if (messageInput.classList.contains("invalid")) validateMessage(); });

// When the form is submitted, check everything first
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  // Run all three checks (not stopping at the first mistake, so every error shows)
  const nameOk = validateName();
  const emailOk = validateEmail();
  const messageOk = validateMessage();

  if (nameOk && emailOk && messageOk) {
    // Send the message to Formspree (it forwards it to our email)
    const sendButton = form.querySelector("button[type='submit']");
    sendButton.disabled = true;
    sendButton.textContent = "Sending...";
    successMessage.hidden = true;
    failedMessage.hidden = true;

    fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { "Accept": "application/json" }
    })
      .then(function (response) {
        if (response.ok) {
          successMessage.hidden = false;
          successMessage.scrollIntoView({ behavior: "smooth", block: "center" }); // make sure it is seen on a phone
          form.reset();
        } else {
          failedMessage.hidden = false;
        }
      })
      .catch(function () {
        // No internet or Formspree could not be reached
        failedMessage.hidden = false;
      })
      .finally(function () {
        sendButton.disabled = false;
        sendButton.textContent = "Send message";
      });
  } else {
    successMessage.hidden = true;
    failedMessage.hidden = true;
    // Move the cursor to the first field with a mistake
    form.querySelector(".invalid").focus();
  }
});
