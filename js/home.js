// Mobile menu dropdown toggle
const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
const mobileMenuDropdown = document.getElementById("mobile-menu");
mobileMenuToggle.addEventListener("click", () => {
  if (mobileMenuDropdown.classList.contains("hidden")) {
    mobileMenuDropdown.classList.remove("hidden");
    mobileMenuDropdown.classList.remove("animate__fadeOutUp");
    mobileMenuDropdown.classList.add("animate__fadeInDown");
  } else {
    mobileMenuDropdown.classList.remove("animate__fadeInDown");
    mobileMenuDropdown.classList.add("animate__fadeOutUp");
    setTimeout(() => {
      mobileMenuDropdown.classList.add("hidden");
    }, 400);
  }
});

// Optional: close menu on link click
mobileMenuDropdown.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenuDropdown.classList.remove("animate__fadeInDown");
    mobileMenuDropdown.classList.add("animate__fadeOutUp");
    setTimeout(() => {
      mobileMenuDropdown.classList.add("hidden");
    }, 400);
  });
});
// Back to Top Button
const backToTop = document.getElementById("backToTopBtn");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTop.classList.remove("hidden");
    backToTop.classList.add("scale-100", "opacity-100");
  } else {
    backToTop.classList.add("hidden");
    backToTop.classList.add("scale-0", "opacity-0");
  }
});
backToTop.addEventListener("click", () => {
  document.getElementById("home").scrollIntoView({
    behavior: "smooth",
  });
});

// Scrollspy functionality
document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelectorAll("nav a[data-scrollspy]");
  const sections = Array.from(navLinks).map((link) => {
    const id = link.getAttribute("href").replace("#", "");
    return document.getElementById(id);
  });

  function onScroll() {
    let scrollPos = window.scrollY + 120; // 120px offset for fixed header
    let currentSectionIndex = 0;

    sections.forEach((section, idx) => {
      if (section && section.offsetTop <= scrollPos) {
        currentSectionIndex = idx;
      }
    });

    navLinks.forEach((link, idx) => {
      if (idx === currentSectionIndex) {
        link.classList.add("text-yellow-400", "font-bold");
        link.classList.remove("text-white");
      } else {
        link.classList.remove("text-yellow-400", "font-bold");
        link.classList.add("text-white");
      }
    });
  }

  window.addEventListener("scroll", onScroll);
  onScroll(); // initial call
});

// FAQ hide/show functionality
function toggleFaq(idx) {
  var answer = document.getElementById("faq-answer-" + idx);
  var arrow = document.getElementById("faq-arrow-" + idx);
  if (!answer) return;
  if (answer.style.display === "none" || answer.style.display === "") {
    answer.style.display = "block";
    arrow.style.transform = "rotate(180deg)";
  } else {
    answer.style.display = "none";
    arrow.style.transform = "rotate(0deg)";
  }
}
// Hide all answers by default
document.addEventListener("DOMContentLoaded", function () {
  for (let i = 0; i < 3; i++) {
    var answer = document.getElementById("faq-answer-" + i);
    if (answer) answer.style.display = "none";
  }
});
