const userFirstNameInput = document.getElementById("name"),
      userLastNameInput = document.getElementById("surname"),
      userPasswordInput = document.getElementById("password"),
      checkPass = document.querySelector(".check");

function encodeToRot13(e) {
  return e.replace(/[A-Za-z0-9]/g, c =>
    "nopqrstuvwxyzabcdefghijklmNOPQRSTUVWXYZABCDEFGHIJKLM5678901234"[
      "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789".indexOf(c)
    ]
  );
}

checkPass.addEventListener("change", function() {
  userPasswordInput.type = this.checked ? "text" : "password";
});

let users = [
  { name: "Student1", surname: "SurnameStd1", password: "409kbSTD" },
  { name: "Student2", surname: "SurnameStd2", password: "410kbSTD" }
];

let admin = [{ name: "Admin", surname: "surnameAdmin", password: "admin147258" }];

function encryptUsers(arr) {
  return arr.map(u => ({
    name: encodeToRot13(u.name),
    surname: encodeToRot13(u.surname),
    password: encodeToRot13(u.password)
  }));
}

if (!localStorage.getItem("usersInformation")) {
  localStorage.setItem("usersInformation", JSON.stringify(encryptUsers(users)));
  localStorage.setItem("adminInformation", JSON.stringify(encryptUsers(admin)));
  localStorage.setItem("isUser", false);
  localStorage.setItem("isAdmin", false);
}

function loginUser(e) {
  e.preventDefault();
  const encUsers = encryptUsers(users);
  const encAdmin = encryptUsers(admin);

  const name = encodeToRot13(userFirstNameInput.value);
  const surname = encodeToRot13(userLastNameInput.value);
  const password = encodeToRot13(userPasswordInput.value);

  if (encAdmin.some(a => a.name === name && a.surname === surname && a.password === password)) {
    localStorage.setItem("isAdmin", true);
    location.href = "admin.html";
    return;
  }

  const usersFromStorage = JSON.parse(localStorage.getItem("usersInformation"));
  if (usersFromStorage.some(u => u.name === name && u.surname === surname && u.password === password)) {
    localStorage.setItem("isUser", true);
    location.href = "user.html";
    return;
  }

  alert("Невірні дані користувача!");
}

document.getElementById("form").addEventListener("submit", loginUser);
