// login button
document
  .querySelector("#login-btn-register-page")
  .addEventListener("click", function () {
    window.location.href = "/index.html";
  });

// register button
const registerButton = document
  .querySelector("#register-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const email = document.querySelector("#email").value;
    const number = document.querySelector("#number").value;
    const pin = document.querySelector("#pin").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exists = users.find((user) => user.email === email);
    if (exists) {
      return alert("Email already registered!😢");
    }
    if (number.length !== 11) {
      return alert("Number should be 11");
    }

    const newUser = {
      email,
      number,
      pin,
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registration successful!😎");
    window.location.href = "/index.html";
  });
