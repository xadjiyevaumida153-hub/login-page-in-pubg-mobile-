document.addEventListener(
)
function jonatish() {
  let login = document.querySelector("#login").value;
  let password = document.querySelector("#password").value;

  if (!login) {
    alert("logini kiriting");
    return;
  }


  var loginLocal = localStorage.getItem("login");
  var passwordlocal = localStorage.getItem("password");

  // if (password.length < 8) {
  //   alert("hato, 8 tadan kam parol bolishi mumkun emas");
  //   return;
  // }

  // if (!/[0-9]/.test(password)) {
  //   alert("1ta dona son bolishi kerak");
  //   return;
  // }

  // if (!/[A-Z]/.test(password)) {
  //   alert("katta harf bolishi kerak");
  //   return;
  // }
  if (login == loginLocal && password == passwordlocal) {
    window.location.href = "/dashbord.html";
  } else {
    alert("hato");
  }
}
function saveBtn() {
  var login = document.querySelector("#login").value;
  var password = document.querySelector("#password").value;
  var name = document.querySelector("#name").value;

  localStorage.setItem("name", name);
  localStorage.setItem("login", login);
  localStorage.setItem("password", password);

  window.location.href = "/";
}
