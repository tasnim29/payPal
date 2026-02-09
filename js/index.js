// register button
document
  .querySelector("#register-btn-login-page")
  .addEventListener("click", function () {
    window.location.href = "/register.html";
  });

document
  .querySelector("#login-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const email = document.querySelector("#email").value;

    const pin = document.querySelector("#pin").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find((u) => u.email === email && u.pin === pin);

    if (user) {
      alert("Login successful!🎉");
      localStorage.setItem("current-user", JSON.stringify(user));
      window.location.href = "/main.html";
    } else {
      return alert("Invalid email or pin!😢");
    }
  });
