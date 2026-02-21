function checkLogin() {
  if (!localStorage.user) location = "login.html";
}

function getUser() {
  return JSON.parse(localStorage.user);
}

function logout() {
  localStorage.clear();

  location = "login.html";
}
