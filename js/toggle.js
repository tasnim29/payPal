document.querySelector(".cash-out-form").style.display = "none";
document.querySelector(".add-money-form").style.display = "block";

document.querySelector("#add-money-box").addEventListener("click", function () {
  document.querySelector(".cash-out-form").style.display = "none";
  document.querySelector(".add-money-form").style.display = "block";

  document.querySelector("#cash-out-box").classList.remove("active");
  document.querySelector("#add-money-box").classList.add("active");
});
document.querySelector("#cash-out-box").addEventListener("click", function () {
  document.querySelector(".cash-out-form").style.display = "block";
  document.querySelector(".add-money-form").style.display = "none";

  document.querySelector("#add-money-box").classList.remove("active");
  document.querySelector("#cash-out-box").classList.add("active");
});
