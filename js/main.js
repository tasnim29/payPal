const addMoneyButton = document.querySelector("#add-money-btn");

const currentUser = JSON.parse(localStorage.getItem("current-user"));
if (!currentUser) {
  window.location.href = "/index.html";
} else {
  console.log("Logged in", currentUser.email);
}

const mainUpContent = document.querySelector(".main-up-content >div>div");
const p = document.createElement("p");
p.style.color = "white";

p.innerText = `Logged in as: ${currentUser.email}`;

mainUpContent.append(p);

// get amount in local storage
const savedBalance = localStorage.getItem("main-balance");

if (savedBalance) {
  document.querySelector(".main-balance").innerText = savedBalance;
}

// main add money functionality
addMoneyButton.addEventListener("click", function (event) {
  event.preventDefault();

  const selectedBank = document.querySelector("#bank").value;
  const email = document.querySelector("#email").value;
  const pin = document.querySelector("#pin").value;

  const amount = document.querySelector("#amount").value;
  const convertedAmount = parseInt(amount);

  const mainBalanceEl = document.querySelector(".main-balance");

  const mainBalance = mainBalanceEl.innerText;
  let convertedMainBalance = parseInt(mainBalance);

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const exists = users.find((user) => user.email === email && user.pin === pin);

  if (!exists) {
    return alert("Invalid email or pin! 😢");
  }

  if (convertedAmount <= 0) {
    return alert("Enter valid amount ❌");
  }

  let newBalance = convertedMainBalance + convertedAmount;
  mainBalanceEl.innerText = newBalance;

  //   set amount in local storage
  localStorage.setItem("main-balance", newBalance);

  alert("Money Added Successfully 💰");
});

// logout button
document.querySelector(".logout-btn").addEventListener("click", function () {
  localStorage.removeItem("current-user");
  window.location.href = "./index.html";
});
