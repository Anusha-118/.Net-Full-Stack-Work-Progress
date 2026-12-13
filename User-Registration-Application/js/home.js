const dashboard = document.getElementById("dashboard");
const welcome = document.querySelector("#welcome");
const details = document.querySelector("#userDetails");
const logoutBtn = document.getElementById("logoutBtn");
const tip = document.getElementById("tip");

// Returns the registered user who owns the current session, or null
function getCurrentUser() {
  try {
    const session = JSON.parse(sessionStorage.getItem("loggedInUser"));
    const users = JSON.parse(localStorage.getItem("users")) || [];
    return users.find(u => u.username === session.username) || null;
  } catch (error) {
    return null; // no session or damaged data
  }
}

function addRow(label, value) {
  const row = document.createElement("div");
  row.className = "row";
  const name = document.createElement("span");
  name.textContent = label;
  const data = document.createElement("strong");
  data.textContent = value; // textContent is safe for user data
  row.appendChild(name);
  row.appendChild(data);
  details.appendChild(row);
}

// Protect the page. "pageshow" also runs when the Back button restores it.
window.addEventListener("pageshow", function () {
  const user = getCurrentUser();
  details.innerHTML = "";

  if (!user) {
    dashboard.style.visibility = "hidden";
    sessionStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
    return;
  }

  welcome.textContent = "Welcome, " + user.fullName;
  addRow("Full Name", user.fullName);
  addRow("Username", user.username);
  addRow("Email", user.email);
  dashboard.style.visibility = "visible";
});

// Called by the inline mouse events in home.html
function highlightWelcome(isOver) {
  welcome.style.color = isOver ? "#0f6e75" : "";
}

// Event listener way: click event
logoutBtn.addEventListener("click", function () {
  sessionStorage.removeItem("loggedInUser"); // removes the login session
  sessionStorage.clear();                    // removes all session data
  window.location.href = "login.html";       // localStorage users are kept
});

// Property way: mouse events
logoutBtn.onmouseover = function () { tip.textContent = "Logging out ends this session. Your account stays saved."; };
logoutBtn.onmouseout = function () { tip.textContent = ""; };

// Event listener way: keyboard event (Escape logs out)
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") logoutBtn.click();
});
