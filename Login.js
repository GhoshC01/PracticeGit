const loginForm = document.getElementById('loginForm');
const message = document.getElementById('message');

loginForm.addEventListener('submit', (e) => {
  e.preventDefault(); // Stop page refresh

  const user = document.getElementById('username').value;
  const pass = document.getElementById('password').value;

  // Static credential check
  if (user === "admin" && pass === "1234") {
    message.innerText = "Login Successful! Welcome.";
    message.style.color = "green";
    // window.location.href = "dashboard.html"; // Optional redirect
  } else {
    message.innerText = "Invalid username or password.";
    message.style.color = "red";
  }
});