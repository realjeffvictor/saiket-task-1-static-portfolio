// Wait until the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const introSplash = document.getElementById("introSplash");
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("nameInput");
  const emailInput = document.getElementById("emailInput");
  const messageInput = document.getElementById("messageInput");
  const formAlert = document.getElementById("formAlert");
  const yearSpan = document.getElementById("year");

  // Lock scrolling briefly while the ember splash is shown, then fade out
  if (introSplash) {
    document.body.classList.add("intro-active");

    const dismissIntro = () => {
      introSplash.classList.add("is-hidden");
      document.body.classList.remove("intro-active");
    };

    const autoDismissTimer = window.setTimeout(dismissIntro, 2200);

    introSplash.addEventListener("click", () => {
      window.clearTimeout(autoDismissTimer);
      dismissIntro();
    });
  }

  // Set current year automatically in the footer
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Simple email format check
  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Helper to toggle Bootstrap validation classes on an input
  const setFieldValidity = (input, isValid) => {
    input.classList.toggle("is-valid", isValid);
    input.classList.toggle("is-invalid", !isValid);
  };

  // Validate on submit
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // Stop page reload for static demo

    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const messageValue = messageInput.value.trim();

    const isNameValid = nameValue.length >= 2;
    const isEmailValid = isValidEmail(emailValue);
    const isMessageValid = messageValue.length >= 10;

    setFieldValidity(nameInput, isNameValid);
    setFieldValidity(emailInput, isEmailValid);
    setFieldValidity(messageInput, isMessageValid);

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      formAlert.className = "alert alert-danger";
      formAlert.textContent = "Please fix the highlighted fields before submitting.";
      return;
    }

    // Show confirmation message and reset fields
    formAlert.className = "alert alert-success";
    formAlert.textContent = `Thanks, ${nameValue}! Your message passed validation (static demo).`;

    form.reset();
    [nameInput, emailInput, messageInput].forEach((field) => {
      field.classList.remove("is-valid", "is-invalid");
    });
  });
});
