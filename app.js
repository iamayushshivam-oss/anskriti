const noBtn = document.querySelector(".no");

noBtn.addEventListener("mouseover", () => {
  const x = Math.random() * 400;
  const y = Math.random() * 200;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

function yesClick() {
  document.querySelector(".card").innerHTML =
    "<h1>😍 Yay! I knew it! 💖</h1><p>Happy Valentine’s Day 💘</p>";
}