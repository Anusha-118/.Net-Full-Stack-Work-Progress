// DOM selectors: getElementById() and querySelector()
const form = document.getElementById("registerForm");
const messageBox = document.getElementById("messageBox");
const fullNameInput = document.getElementById("fullName");
const usernameInput = document.getElementById("username");
const emailInput = document.getElementById("email");
const passwordInput = document.querySelector("#password");
const confirmInput = document.querySelector("#confirmPassword");
const passwordHint = document.querySelector("#passwordHint");
const registerBtn = document.querySelector("#registerBtn");

// Read users safely, even if storage is empty or damaged
function getUsers() {
  try {
    const users = JSON.parse(localStorage.getItem("users"));
    return Array.isArray(users) ? users : [];
  } catch (error) {
    localStorage.removeItem("users"); // discard unreadable data
    return [];
  }
}

// createElement(), appendChild(), remove() and textContent
function showMessage(text, type) {
  const old = messageBox.querySelector(".message");
  if (old) old.remove();

  const message = document.createElement("p");
  message.className = "message " + type;
  message.textContent = text;
  messageBox.appendChild(message);
  message.scrollIntoView({ block: "nearest" });
}

// Called by the inline onclick in register.html
function togglePasswords() {
  const type = document.getElementById("showPassword").checked ? "text" : "password";
  passwordInput.type = type;
  confirmInput.type = type;
}

// EVENT APPROACH 2 (property way): keyboard event
passwordInput.onkeyup = function () {
  const strong = passwordInput.value.length >= 6;
  passwordHint.textContent = strong ? "Password length is fine" : "At least 6 characters";
  passwordHint.style.color = strong ? "green" : "#a32121"; // style property
};

// Property way: mouse events
registerBtn.onmouseover = function () { registerBtn.style.letterSpacing = "1px"; };
registerBtn.onmouseout = function () { registerBtn.style.letterSpacing = "normal"; };

// Returns an error message, or an empty string if everything is valid
function validate(user, confirmPassword) {
  if (!user.fullName || !user.username || !user.email || !user.password || !confirmPassword) {
    return "Fill in all fields.";
  }
  if (user.fullName.length < 3) return "Full name needs at least 3 characters.";
  if (!/^[A-Za-z0-9_]{3,20}$/.test(user.username)) {
    return "Username must be 3 to 20 letters, numbers or underscores.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(user.email)) return "Enter a valid email address.";
  if (user.password.length < 6) return "Password needs at least 6 characters.";
  if (user.password !== confirmPassword) return "Passwords do not match.";

  const users = getUsers();
  if (users.some(u => u.username.toLowerCase() === user.username.toLowerCase())) {
    return "That username is taken.";
  }
  if (users.some(u => u.email.toLowerCase() === user.email.toLowerCase())) {
    return "That email is already registered.";
  }
  return "";
}

// EVENT APPROACH 3 (event listener way): form event
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const user = {
    fullName: fullNameInput.value.trim(),
    username: usernameInput.value.trim(),
    email: emailInput.value.trim(),
    password: passwordInput.value // learning only: never store plain text in real apps
  };

  const error = validate(user, confirmInput.value);
  if (error) {
    showMessage(error, "error");
    return;
  }

  try {
    const users = getUsers();
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
  } catch (e) {
    showMessage("Your browser blocked storage, so the account was not saved.", "error");
    return;
  }

  registerBtn.disabled = true; // prevents double submission
  showMessage("Registration successful. Opening the login page...", "success");
  setTimeout(function () { window.location.href = "login.html"; }, 1500);
});

// SAFE clear() demo: never called automatically.
// To try it, type clearAllData() in the DevTools Console on this page.
function clearAllData() {
  if (confirm("Delete ALL stored data for this site?")) {
    localStorage.clear();
    sessionStorage.clear();
  }
}
