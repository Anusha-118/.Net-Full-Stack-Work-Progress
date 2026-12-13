const form = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.querySelector("#password");
const capsWarning = document.querySelector("#capsWarning");
const loginBtn = document.querySelector("#loginBtn");
const messageBox = document.querySelector("#messageBox");

// innerHTML is used only with fixed text written by us, never with user input
function showMessage(html, type) {
  messageBox.innerHTML = '<p class="message ' + type + '">' + html + "</p>";
}

function getUsers() {
  try {
    const users = JSON.parse(localStorage.getItem("users"));
    return Array.isArray(users) ? users : [];
  } catch (error) {
    return [];
  }
}

// Called by the inline onclick in login.html
function resetLoginForm() {
  form.reset();
  messageBox.innerHTML = "";
  localStorage.removeItem("lastUsername"); // forget the remembered username
  usernameInput.focus();
}

// Fill in the last successful username, if any
usernameInput.value = localStorage.getItem("lastUsername") || "";

// Property way: change event
usernameInput.onchange = function () {
  usernameInput.value = usernameInput.value.trim();
};

// Event listener way: keyboard event
passwordInput.addEventListener("keyup", function (event) {
  const capsOn = event.getModifierState && event.getModifierState("CapsLock");
  capsWarning.textContent = capsOn ? "Caps Lock is on" : "";
});

// Event listener way: form event
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    showMessage("Enter your username and password.", "error");
    return;
  }

  const users = getUsers();
  if (users.length === 0) {
    showMessage("No accounts yet. <a href='register.html'>Register first</a>.", "error");
    return;
  }

  const user = users.find(u =>
    u.username.toLowerCase() === username.toLowerCase() && u.password === password);

  if (!user) {
    showMessage("Wrong username or password.", "error");
    passwordInput.style.borderColor = "#a32121";
    return;
  }

  // Store only what is needed, never the password
  sessionStorage.setItem("loggedInUser",
    JSON.stringify({ username: user.username, fullName: user.fullName }));
  localStorage.setItem("lastUsername", user.username);

  loginBtn.disabled = true;
  showMessage("Login successful. Opening your dashboard...", "success");
  setTimeout(function () { window.location.href = "home.html"; }, 1000);
});

// Property way: click on an input resets its error border
passwordInput.onclick = function () { passwordInput.style.borderColor = ""; };
