export function getUsers() {
  var savedText = localStorage.getItem("users");

  if (savedText === null) {
    return [];
  }

  return JSON.parse(savedText);
}

export function saveUsers(usersArray) {
  localStorage.setItem("users", JSON.stringify(usersArray));
}


export function checkLogin() {
  var loggedInUser = localStorage.getItem("loggedInUser");

  if (loggedInUser === null) {
    window.location.href = "login.html";
  }
}


export function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "login.html";
}


export function getComplaintsKey() {
  return "complaints_" + localStorage.getItem("loggedInUser");
}

export function getComplaints() {
  var savedText = localStorage.getItem(getComplaintsKey());

  if (savedText === null) {
    return [];
  }

  return JSON.parse(savedText);
}

export function saveComplaints(complaintsArray) {
  var textToSave = JSON.stringify(complaintsArray);

  localStorage.setItem(getComplaintsKey(), textToSave);
}
