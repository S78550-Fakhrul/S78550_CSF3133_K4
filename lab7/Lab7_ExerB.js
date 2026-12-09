// ===== PROGRESS BAR FOR THE SIGN-UP FORM =====
const bar = document.getElementById("formBar");
const percentText = document.getElementById("formPercent");
const statusMsg = document.getElementById("formStatus");
const fields = document.querySelectorAll(".field");   // the four form fields

// counts the filled fields and updates the bar, percentage and message
function updateProgress() {
  let filled = 0;
  for (let i = 0; i < fields.length; i++) {
    if (fields[i].value.trim() !== "") {
      filled++;
    }
  }

  const percent = filled * 25;                        // 4 fields x 25% each
  bar.style.width = percent + "%";
  percentText.textContent = percent + "%";

  if (percent === 100) {
    statusMsg.textContent = "Ready to submit!";
  } else {
    statusMsg.textContent = "";
  }
}

// update whenever a field changes (typing, clearing or choosing from the list)
for (let i = 0; i < fields.length; i++) {
  fields[i].addEventListener("input", updateProgress);
  fields[i].addEventListener("change", updateProgress);
}

updateProgress();                                     // show 0% when the page loads