const button = document.querySelector(".button");
const lightText = document.querySelector(".light");
const darkText = document.querySelector(".dark");
const sunIcon = document.querySelector(".sun");
const moonIcon = document.querySelector(".moon");

let isLight = true;

button.addEventListener("click", () => {
  if (isLight) {
    document.body.style.backgroundColor = "var(--light-blue)";
    button.style.backgroundColor = "var(--light-blue1)";
    button.style.border = "1px outset var(--blue)";
    lightText.classList.remove("active-text");
    darkText.classList.add("active-text");

    sunIcon.classList.remove("down", "up");
    moonIcon.classList.remove("down", "up");

    // Animate
    sunIcon.classList.add("down");
    moonIcon.classList.add("down");
  } else {
    document.body.style.backgroundColor = "var(--light-orange)";
    button.style.backgroundColor = "var(--light-orange1)";
    button.style.border = "1px outset var(--orange)";
    darkText.classList.remove("active-text");
    lightText.classList.add("active-text");

    sunIcon.classList.remove("down", "up");
    moonIcon.classList.remove("down", "up");

    // Animate
    sunIcon.classList.add("up");
    moonIcon.classList.add("up");
  }
  isLight = !isLight;
});
