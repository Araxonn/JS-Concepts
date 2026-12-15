const form = document.querySelector("#registerForm");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

form.addEventListener("submit", (event) => {
  event.preventDefault();
  // Get values
  const username = document.querySelector("#username").value;
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;
  const confirmPassword = document.querySelector("#confirmPassword").value;

  // Error msg
  const nameError = document.querySelector("#nameError");
  const emailError = document.querySelector("#emailError");
  const passwordError = document.querySelector("#passwordError");
  const confirmError = document.querySelector("#confirmError");
  const successMessage = document.querySelector("#successMessage");

  // Clear previous errors
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  confirmError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

  // Name validation
  if (username.length < 3) {
    nameError.textContent = "Name must contain at least 3 characters";
    isValid = false;
  }

  // Email validation

  if (!emailPattern.test(email)) {
    emailError.textContent = "Enter a valid email";
    isValid = false;
  }

  // Password validation

  if (!passwordPattern.test(password)) {
    passwordError.textContent =
      "Password needs 8 characters, uppercase, lowercase and a number";

    isValid = false;
  }

  // Confirm password validation
  if (password !== confirmPassword || confirmPassword === "") {
    confirmError.textContent = "Passwords do not match";
    isValid = false;
  }

  // Final result
  if (isValid) {
    successMessage.textContent = "Registration successful!";

    console.log({
      username,
      email,
    });

    form.reset();
  }
});

username.addEventListener("input", () => {
  if (username.value.trim().length < 3) {
    nameError.textContent = "Name must contain at least 3 characters";
  } else {
    nameError.textContent = "";
  }
});

email.addEventListener("input", () => {
  if (!emailPattern.test(email)) {
    emailError.textContent = "Enter a valid email";
  }
});

password.addEventListener("input", () => {
  if (!passwordPattern.test(password)) {
    passwordError.textContent =
      "Password needs 8 characters, uppercase, lowercase and a number";
  }
});

password.addEventListener("input", () => {
  if (password !== confirmPassword || confirmPassword === '') {
    confirmError.textContent =
      "Passwords do not match";
  }
});
