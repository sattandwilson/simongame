let level = 0;
let success = false;
let running = false;
const randomNum = Math.floor(Math.random() * 4);
let computerGeneratedSequenceArr = [];
let userGeneratedSequenceArr = [];
const allButtons = document.querySelectorAll(".btn");
const h1 = document.getElementById("level-title");
const idToIndex = { green: 0, red: 1, yellow: 2, blue: 3 };
const flashMap = {
  green: "#7CFC00",
  red: "#b22222",
  yellow: "#FFD700",
  blue: "#1E90FF",
};

const turnComputer = () => {
  const randomNum = Math.floor(Math.random() * 4);
  computerGeneratedSequenceArr.push(randomNum);
  switch (randomNum) {
    case 0:
      const green = document.getElementById("green");
      green.style.backgroundColor = "#7CFC00";
      const soundGreen = new Audio("sounds/green.mp3");
      soundGreen.play();
      setTimeout(() => {
        green.style.backgroundColor = "green";
      }, 100);
      break;
    case 1:
      const red = document.getElementById("red");
      red.style.backgroundColor = "#b22222";
      const soundRed = new Audio("sounds/red.mp3");
      soundRed.play();
      setTimeout(() => {
        red.style.backgroundColor = "red";
      }, 100);
      break;
    case 2:
      const yellow = document.getElementById("yellow");
      yellow.style.backgroundColor = "#FFD700";
      const soundYellow = new Audio("sounds/yellow.mp3");
      soundYellow.play();
      setTimeout(() => {
        yellow.style.backgroundColor = "yellow";
      }, 100);
      break;
    case 3:
      const blue = document.getElementById("blue");
      blue.style.backgroundColor = "#1E90FF";
      const soundBlue = new Audio("sounds/blue.mp3");
      soundBlue.play();
      setTimeout(() => {
        blue.style.backgroundColor = "blue";
      }, 100);
      break;
    default:
      break;
  }
  console.log("computer initial: ", computerGeneratedSequenceArr);
};

const startSimon = () => {
  running = true;
  level++;
  h1.innerText = `Level ${level}`;
  userGeneratedSequenceArr = [];
  // first is computer's turn...
  turnComputer();
};

const handleButtonAction = (evt) => {
  if (!running) return;
  const id = evt.target.id;
  userGeneratedSequenceArr.push(idToIndex[id]);
  const elem = document.getElementById(id);
  elem.style.backgroundColor = flashMap[id];
  setTimeout(() => {
    elem.style.backgroundColor = id;
  }, 100);
  console.log("computer: ", computerGeneratedSequenceArr);
  console.log("user: ", userGeneratedSequenceArr);
  console.log(
    userGeneratedSequenceArr[userGeneratedSequenceArr.length - 1],
    computerGeneratedSequenceArr[userGeneratedSequenceArr.length - 1]
  );
  if (
    JSON.stringify(userGeneratedSequenceArr) ===
    JSON.stringify(computerGeneratedSequenceArr)
  ) {
    sound = new Audio(`sounds/${id}.mp3`);
    sound.play();
    setTimeout(() => {
      startSimon();
    }, 500);
  } else if (
    userGeneratedSequenceArr[userGeneratedSequenceArr.length - 1] ===
    computerGeneratedSequenceArr[userGeneratedSequenceArr.length - 1]
  ) {
    sound = new Audio(`sounds/${id}.mp3`);
  } else {
    sound = new Audio("sounds/wrong.mp3");
    running = false;
    h1.innerText = "Game over! Press any key to restart.";
    level = 0;
  }
  sound.play();
};

// Initial keypress starting event;
document.addEventListener("keypress", () => {
  if (!running) {
    startSimon();
  }
});

// Adding click listeners to all buttons with handler function...
allButtons.forEach((button) =>
  button.addEventListener("click", handleButtonAction)
);
