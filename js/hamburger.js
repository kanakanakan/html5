const hambIcon = document.querySelectorAll(".hamb-icon");
const hamb = document.querySelector(".hamburger");
const bar1 = document.querySelector(".hamb-bar--one");
const bar2 = document.querySelector(".hamb-bar--two");
const bar3 = document.querySelector(".hamb-bar--three");

console.log(bar1);

hambIcon.forEach((icon) => {
  icon.addEventListener("click", () => {
    hamb.classList.toggle("hamburger--active");
    bar1.classList.toggle("hamb-bar1--active");
    bar2.classList.toggle("hamb-bar2--active");
    bar3.classList.toggle("hamb-bar3--active");
  });
});
