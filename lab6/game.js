// ===== VARIABLES =====
var gameStarted = false;                          // becomes true after Start Game
var wins = 0;
var losses = 0;
var draws = 0;
var results = [];                                 // stores "Win", "Lose" or "Draw" for every round
var choices = ["rock", "paper", "scissors"];      // possible choices
var historyHeader = "<tr><th>Round</th><th>You</th><th>Computer</th><th>Result</th></tr>";

// ===== startGame(): check the name, show welcome and start time =====
function startGame() {
  var name = document.getElementById("playerName").value;

  if (name.trim() === "") {                       // empty name: alert and stop
    alert("Please enter your name.");
    return;
  }

  document.getElementById("welcome").innerHTML = "Welcome, " + name + "!";
  document.getElementById("startTime").innerHTML = "Started on: " + new Date();
  gameStarted = true;                             // allow the game to start
}

// ===== getComputerChoice(): random choice from the array =====
function getComputerChoice() {
  var index = Math.floor(Math.random() * 3);      // 0, 1 or 2
  return choices[index];
}

// ===== playRound(): play one round =====
function playRound(playerChoice) {
  // the game must be started first
  if (gameStarted === false) {
    alert("Click Start Game first.");
    return;
  }

  var computerChoice = getComputerChoice();
  var outcome;

  // decide the result: rock beats scissors, scissors beats paper, paper beats rock
  if (playerChoice === computerChoice) {
    outcome = "Draw";
  } else if (playerChoice === "rock" && computerChoice === "scissors") {
    outcome = "Win";
  } else if (playerChoice === "scissors" && computerChoice === "paper") {
    outcome = "Win";
  } else if (playerChoice === "paper" && computerChoice === "rock") {
    outcome = "Win";
  } else {
    outcome = "Lose";
  }

  // change the player's image
  var playerImgEl = document.getElementById("playerImg");
  if (playerChoice === "rock") {
    playerImgEl.src = "Rock.png";
  } else if (playerChoice === "paper") {
    playerImgEl.src = "Paper.jpeg";
  } else {
    playerImgEl.src = "Scissors.jpeg";
  }

  // change the computer's image
  var computerImgEl = document.getElementById("computerImg");
  if (computerChoice === "rock") {
    computerImgEl.src = "Rock.png";
  } else if (computerChoice === "paper") {
    computerImgEl.src = "Paper.jpeg";
  } else {
    computerImgEl.src = "Scissors.jpeg";
  }

  // show the result message and change its colour
  var resultEl = document.getElementById("result");
  if (outcome === "Win") {
    resultEl.innerHTML = "You win!";
    resultEl.style.color = "green";
    wins++;
  } else if (outcome === "Lose") {
    resultEl.innerHTML = "You lose!";
    resultEl.style.color = "red";
    losses++;
  } else {
    resultEl.innerHTML = "It's a draw!";
    resultEl.style.color = "grey";
    draws++;
  }

  // update the scoreboard
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // store the result and add a row to the history table
  results.push(outcome);
  document.getElementById("history").innerHTML +=
    "<tr><td>" + results.length + "</td>" +
    "<td>" + playerChoice + "</td>" +
    "<td>" + computerChoice + "</td>" +
    "<td>" + outcome + "</td></tr>";
}

// ===== showSummary(): count wins with a for loop =====
function showSummary() {
  var rounds = results.length;
  var summaryEl = document.getElementById("summary");

  if (rounds === 0) {                             // avoid dividing by zero
    summaryEl.innerHTML = "You have not played any rounds yet.";
    return;
  }

  var winCount = 0;
  for (var i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  var percent = Math.round((winCount / rounds) * 100);
  summaryEl.innerHTML = "You played " + rounds + " rounds and won " + percent + "%";
}

// ===== resetGame(): put everything back to the start =====
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  results = [];                                   // empty the array

  document.getElementById("wins").innerHTML = 0;
  document.getElementById("losses").innerHTML = 0;
  document.getElementById("draws").innerHTML = 0;
  document.getElementById("result").innerHTML = "";
  document.getElementById("summary").innerHTML = "";
  document.getElementById("history").innerHTML = historyHeader;   // keep only the header row
  document.getElementById("playerImg").src = "Rock.png";
  document.getElementById("computerImg").src = "Rock.png";
}