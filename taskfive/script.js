// Show simple interaction
function showMessage() {
  alert("Hello! Thanks for checking out my Capstone Project ");
}

// Example: Optimize performance by lazy-loading images dynamically
document.addEventListener("DOMContentLoaded", () => {
  const images = document.querySelectorAll("img[loading='lazy']");
  images.forEach(img => {
    img.addEventListener("load", () => {
      console.log(`${img.alt} loaded successfully.`);
    });
  });
});
