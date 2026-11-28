// ===== Part 1: ERRORS FOUND (line numbers refer to the given code) =====
// Error 1 (grade.html, Line 9): onsubmit="checkMark()" has no return, so return false cannot stop the form; use onsubmit="return checkMark()"
// Error 2 (grade.html, Line 17): onclick="showtable()" but the function is showTable (JavaScript is case sensitive)
// Error 3 (grade.html, Line 19): script src="grades.js" but the file is named grade.js
// Error 4 (grade.js, Line 5): if (name = "") assigns instead of comparing; should be name === ""
// Error 5 (grade.js, Line 9): isNan should be isNaN
// Error 6 (grade.js, Line 14): mark < 0 && mark > 100 can never be true; should use ||
// Error 7 (grade.js, Line 28): getElementByID should be getElementById
// Error 8 (grade.js, Line 30): style.colour should be style.color
// Error 9 (grade.js, Line 31): return true lets the form submit and reload the page, so the result disappears; should be return false
// Error 10 (grade.js, Line 38): loop starts at i = 1 so grade A is skipped; should start at i = 0
// Error 11 (grade.js, Line 42): innerHtml should be innerHTML

function checkMark() {
  let name = document.forms["gradeForm"]["name"].value;
  let mark = document.forms["gradeForm"]["mark"].value;

  // check for an empty name (Error 4 fixed)
  if (name === "") {
    alert("Name must be filled out.");
    return false;
  }

  // NEW: check for an empty mark (must come before the isNaN check)
  if (mark === "") {
    alert("Mark field cannot be empty.");
    return false;
  }

  // check for a non-numeric mark (Error 5 fixed)
  if (isNaN(mark)) {
    alert("Please enter a valid numeric value.");
    return false;
  }

  // check the range (Error 6 fixed)
  mark = parseInt(mark);
  if (mark < 0 || mark > 100) {
    alert("Mark must be between 0 and 100.");
    return false;
  }

  // work out the grade
  let grade;
  if (mark >= 80) {
    grade = "A";
  } else if (mark >= 65) {
    grade = "B";
  } else if (mark >= 50) {
    grade = "C";
  } else {
    grade = "F";
  }

  // NEW: result colour depends on the grade
  let textColor;
  if (grade === "A" || grade === "B") {
    textColor = "green";
  } else if (grade === "C") {
    textColor = "orange";
  } else {
    textColor = "red";
  }

  // show the result (Errors 7 and 8 fixed)
  document.getElementById("result").innerHTML = name + " got grade " + grade;
  document.getElementById("result").style.color = textColor;

  // NEW: show the date and time of the check
  document.getElementById("checkedOn").innerHTML = "Checked on: " + new Date();
  document.getElementById("checkedOn").style.color = textColor;

  // return false so the page does not reload and the result stays (Error 9 fixed)
  return false;
}

// NEW: Random Mark button puts a whole number from 0 to 100 into the mark field
function randomMark() {
  document.getElementById("mark").value = Math.floor(Math.random() * 101);
}

// Grade table (Errors 10 and 11 fixed)
function showTable() {
  let grades = ["A", "B", "C", "F"];
  let ranges = ["80-100", "65-79", "50-64", "0-49"];
  let tableHTML = "<table><tr><th>Grade</th><th>Mark range</th></tr>";
  for (let i = 0; i < grades.length; i++) {
    tableHTML += "<tr><td>" + grades[i] + "</td><td>" + ranges[i] + "</td></tr>";
  }
  tableHTML += "</table>";
  document.getElementById("tableContainer").innerHTML = tableHTML;
}