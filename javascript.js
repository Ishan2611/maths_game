let playing = false;
let score = 0;
let action;
let timeremaining = 60;
let correctAnswer;

// Start/Reset button
document.getElementById("startset").onclick = function () {
  if (playing) {
    // If playing, reset without reloading
    resetGame();
  } else {
    startGame();
  }
};

// Start game function
function startGame() {
  playing = true;
  score = 0;
  document.getElementById("scoreValue").textContent = score;

  show("timeremaining");
  timeremaining = 60;
  document.getElementById("timeremainingvalue").textContent = timeremaining;

  hide("gameOver");
  document.getElementById("startset").textContent = "Reset Game";

  startCountdown();
  generateQA();
}

// Reset function
function resetGame() {
  stopCountdown();
  playing = false;
  score = 0;
  timeremaining = 60;

  document.getElementById("scoreValue").textContent = score;
  document.getElementById("timeremainingvalue").textContent = timeremaining;
  document.getElementById("gameOver").style.display = "none";
  document.getElementById("startset").textContent = "Start Game";
  hide("correct");
  hide("wrong");
}

// Countdown timer
function startCountdown() {
  action = setInterval(function () {
    timeremaining -= 1;
    document.getElementById("timeremainingvalue").textContent = timeremaining;

    if (timeremaining === 0) {
      stopCountdown();
      show("gameOver");
      document.getElementById("gameOver").innerHTML = `<p>Game Over!</p><p>Your score is: ${score}</p>`;
      hide("timeremaining");
      hide("correct");
      hide("wrong");
      playing = false;
      document.getElementById("startset").textContent = "Start Game";
    }
  }, 1000);
}

// Stop timer
function stopCountdown() {
  clearInterval(action);
}

// Show & hide helper functions
function hide(id) {
  document.getElementById(id).style.display = "none";
}
function show(id) {
  document.getElementById(id).style.display = "block";
}

// Generate question and answers
function generateQA() {
  let x = 1 + Math.floor(Math.random() * 9);
  let y = 1 + Math.floor(Math.random() * 9);
  correctAnswer = x * y;
  document.getElementById("question").textContent = `${x} × ${y}`;

  let correctPosition = 1 + Math.floor(Math.random() * 4);
  document.getElementById("box" + correctPosition).textContent = correctAnswer;

  let answers = [correctAnswer];

  // Fill other boxes with unique wrong answers
  for (let i = 1; i <= 4; i++) {
    if (i !== correctPosition) {
      let wrongAnswer;
      do {
        wrongAnswer = (1 + Math.floor(Math.random() * 9)) * (1 + Math.floor(Math.random() * 9));
      } while (answers.includes(wrongAnswer));
      document.getElementById("box" + i).textContent = wrongAnswer;
      answers.push(wrongAnswer);
    }
  }
}

// Answer box click events
for (let i = 1; i <= 4; i++) {
  document.getElementById("box" + i).onclick = function () {
    if (playing) {
      if (parseInt(this.textContent) === correctAnswer) {
        score++;
        document.getElementById("scoreValue").textContent = score;
        hide("wrong");
        show("correct");
        setTimeout(() => hide("correct"), 1000);
        generateQA();
      } else {
        hide("correct");
        show("wrong");
        setTimeout(() => hide("wrong"), 1000);
      }
    }
  };
}

// Keyboard: Enter key selects correct answer
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && playing) {
    const boxes = document.querySelectorAll(".box");
    for (let box of boxes) {
      if (parseInt(box.textContent) === correctAnswer) {
        box.click();
        break;
      }
    }
  }
});
