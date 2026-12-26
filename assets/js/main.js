document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("nameInput");
  const emailInput = document.getElementById("emailInput");
  const messageInput = document.getElementById("messageInput");
  const formAlert = document.getElementById("formAlert");
  const yearSpan = document.getElementById("year");

  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const setFieldValidity = (input, isValid) => {
    input.classList.toggle("is-valid", isValid);
    input.classList.toggle("is-invalid", !isValid);
  };

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();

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

      formAlert.className = "alert alert-success";
      formAlert.textContent = `Thanks, ${nameValue}! Your message passed validation (static demo).`;

      form.reset();
      [nameInput, emailInput, messageInput].forEach((field) => {
        field.classList.remove("is-valid", "is-invalid");
      });
    });
  }
});
