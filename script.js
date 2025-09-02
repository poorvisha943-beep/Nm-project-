// Small interactivity: Header hover effect
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector("header h1");

  header.addEventListener("mouseover", () => {
    header.style.color = "#fff0f5"; // soft highlight
  });

  header.addEventListener("mouseout", () => {
    header.style.color = "white";
  });
});