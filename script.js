const theme = document.querySelector("#theme");
const appearance = document.querySelector(".appearance");

function showLightImage(image, light) {
  image.dataset.dark ??= image.getAttribute("src");
  image.src = light ? image.dataset.light : image.dataset.dark;
}

theme.hidden = false;
theme.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark-mode");
  theme.setAttribute("aria-pressed", String(dark));
  const room = document.querySelector(".room img");
  if (room) showLightImage(room, !dark);
});

if (appearance) appearance.hidden = false;
appearance?.addEventListener("click", (event) => {
  const choice = event.target.closest("button");
  if (!choice || choice.getAttribute("aria-pressed") === "true") return;

  for (const button of appearance.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === choice));
  }
  for (const image of document.querySelectorAll(".phone img")) {
    showLightImage(image, choice.dataset.mode === "light");
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
