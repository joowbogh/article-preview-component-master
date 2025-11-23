const shareIcon = document.querySelector(".shares i");
const shareBox = document.querySelector(".icon");
const shares = document.querySelector(".shares");


shareIcon.addEventListener("click", () => {
  shareBox.classList.toggle("active");
  shares.classList.toggle("active");
});

