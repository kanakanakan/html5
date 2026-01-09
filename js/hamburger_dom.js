export function initHamburger() {
  const hambIcon = document.querySelector(".hamb-icon");
  const hamburger = document.querySelector(".hamburger");

  const bar1 = document.querySelector(".hamb-bar--one");
  const bar2 = document.querySelector(".hamb-bar--two");
  const bar3 = document.querySelector(".hamb-bar--three");

  if (!hambIcon || !bar1 || !bar2 || !bar3) {
    console.warn("hamburger elements not found");
    return;
  }

  hambIcon.addEventListener("click", () => {
    hamburger.classList.toggle("hamburger--active");

    bar1.classList.toggle("hamb-bar1--active");
    bar2.classList.toggle("hamb-bar2--active");
    bar3.classList.toggle("hamb-bar3--active");
  });
}
