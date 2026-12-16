// ===== 1. FOOTER YEAR: shows the current year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== 2. CLOSE THE MOBILE MENU AFTER A TAP =====
const menu = document.getElementById("mainMenu");
const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

navLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});

// ===== 3. HIGHLIGHT THE NAV LINK OF THE SECTION ON SCREEN =====
const sections = document.querySelectorAll("header[id], section[id]");

function highlightNav() {
  let current = "home";
  sections.forEach(function (section) {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });
  navLinks.forEach(function (link) {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}
window.addEventListener("scroll", highlightNav);
highlightNav();

// ===== 4. BOOKING FORM VALIDATION AND SUCCESS ALERT =====
const form = document.getElementById("bookingForm");
const success = document.getElementById("formSuccess");

form.addEventListener("submit", function (event) {
  event.preventDefault();                             // stay on the page

  if (form.checkValidity()) {
    success.classList.remove("d-none");               // show the success alert
    form.reset();
    form.classList.remove("was-validated");
  } else {
    success.classList.add("d-none");
    form.classList.add("was-validated");              // shows the invalid-feedback messages
  }
});