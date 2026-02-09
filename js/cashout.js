const cashOutBtn = document.querySelector("#cashOut-btn");

const savedMoney = localStorage.getItem("main-balance");
if (savedMoney) {
  document.querySelector(".main-balance").innerText = savedMoney;
}

// cashOut functionality
cashOutBtn.addEventListener("click", function (e) {
  e.preventDefault();

  const email = document.querySelector("#cashout-email").value;
  const pin = document.querySelector("#cashout-pin").value;

  const amount = document.querySelector("#cashout-amount").value;
  const convertedAmount = parseInt(amount);

  const mainBalanceEl = document.querySelector(".main-balance");

  const mainBalance = mainBalanceEl.innerText;
  let convertedMainBalance = parseInt(mainBalance);

  //   console.log(email, pin, amount);

  const users = JSON.parse(localStorage.getItem("users")) || [];
  const exists = users.find((user) => user.email === email && user.pin === pin);

  if (!exists) {
    return alert("Invalid email or pin! 😢");
  }

  if (convertedAmount <= 0) {
    return alert("Enter valid amount ❌");
  }

  let newBalance = convertedMainBalance - convertedAmount;
  mainBalanceEl.innerText = newBalance;

  //   set in local storage
  localStorage.setItem("main-balance", newBalance);
  alert("CashOut Successful 💰");
});
