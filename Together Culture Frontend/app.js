
console.log(globalVariables.appName)

/* document.documentElement.style.setProperty('--primary-color', '#e74c3c'); */

let myValue = 0;

// Function to update the value and bind it to the HTML
function updateValue() {
  myValue += 1; // Increment the value
  document.getElementById("valueDisplay").innerText = myValue; // Bind updated value to the HTML
}

// Event listener to trigger the update on button click
/* document.getElementById("updateButton").addEventListener("click", updateValue); */


document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.querySelector(".navbar");
  let lastScrollTop = 0;
  window.addEventListener("scroll", function () {
    if (window.scrollY > 100) {
      navbar.classList.add("fixed"); // Add fixed class
    } else {
      navbar.classList.remove("fixed"); // Remove fixed class
    }
  });
});

gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".fade-in").forEach((el, index) => {
  gsap.from(el, {
    opacity: 0,
    y: 20,
    duration: 500,
    scrollTrigger: {
      trigger: el,
      start: () => `top ${window.innerHeight * (0.8 - index * 0.1)}px`, // Different start positions
      end: () => `top ${window.innerHeight * (0.5 - index * 0.1)}px`, // Different end positions
      scrub: true
    }
  });
});

/* gsap.from(".fadess-in", {
  opacity: 0,
  y: 100,
  duration: 500,
  scrollTrigger: {
    trigger: ".fade-in",
    start: () => `top ${window.innerHeight * 0.8}px`,
    end: () => `top ${window.innerHeight * 0.5}px`, 
    scrub: true 
  }
}); */