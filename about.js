// Basic feedback form validation
const feedbackForm = document.getElementById("feedbackForm");
const formMessage = document.getElementById("formMessage");

feedbackForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "") {
    formMessage.textContent = "Please fill in all fields.";
    formMessage.className = "form-message error";
  } else if (!email.includes("@") || !email.includes(".")) {
    formMessage.textContent = "Please enter a valid email address.";
    formMessage.className = "form-message error";
  } else {
    formMessage.textContent = "Thank you! Your feedback has been recorded for this demo.";
    formMessage.className = "form-message success";
    feedbackForm.reset();
  }
});
