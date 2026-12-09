// ===== SLIDESHOW =====
let slideIndex = 0;
function showSlides() {
  let slides = document.getElementsByClassName("slide");   // Error 3 fixed: "slide"
  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";                      // hide all slides
  }
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }
  slides[slideIndex - 1].style.display = "block";          // Error 4 fixed: minus 1
  setTimeout(showSlides, 3000);                            // Error 5 fixed: no () after showSlides
}
showSlides();

// ===== PROGRESS BAR =====
let progress = 0;
const joinBtn = document.getElementById("join");           // Error 6 fixed: "join"
const resetBtn = document.getElementById("reset");
const bar = document.getElementById("bar");
const percentText = document.getElementById("percent");
const message = document.getElementById("message");

// NEW: updates the bar, percentage text, message and Join button
function updateProgress() {
  bar.style.width = progress + "%";                        // Error 8 fixed: add "%"
  percentText.textContent = progress + "%";
  if (progress >= 100) {
    message.textContent = "Registration full!";
    joinBtn.disabled = true;                               // disable the Join button
  } else {
    message.textContent = "";
    joinBtn.disabled = false;
  }
}

joinBtn.addEventListener("click", function () {
  if (progress < 100) {                                    // Error 7 fixed: < 100
    progress += 10;
    updateProgress();
  }
});

// NEW: Reset button
resetBtn.addEventListener("click", function () {
  progress = 0;
  updateProgress();
});

// ===== FAQ: each question opens and closes independently =====
const buttons = document.querySelectorAll(".collapsible"); // Error 9 fixed: dot added
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    const panel = this.nextElementSibling;                 // the answer right after this button
    if (panel.style.display === "block") {                 // Error 10 fixed: ===
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
}