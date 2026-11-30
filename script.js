
const themeButton = document.querySelector("#theme-toggle");

if (themeButton) {
  themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    const darkModeOn = document.body.classList.contains("dark-mode");

    themeButton.textContent = darkModeOn
      ? "Switch to light mode"
      : "Switch to dark mode";

    themeButton.setAttribute("aria-pressed", darkModeOn);
  });
}
