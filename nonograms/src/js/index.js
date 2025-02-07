import {
  createTimer,
  startTimer,
  stopTimer,
  getPastTime,
  isTimerRunning,
  resetTimer,
  setPastTime,
  updateTimer,
  resetSaveGameTimer,
} from "./timer.js";
import { soundElement, soundPlay, toggleSound } from "./sound-effects.js";
import { createItem } from "./element.js";
import { puzzles } from "./puzzles.js";

const page = createItem("div", "page");
document.body.append(page);

const container = createItem("div", "container");
const menu = createItem("div", "menu");
const burgerMenu = createItem("div", "burger-menu");
const burgerItem = createItem("span", "burger-item");
burgerMenu.append(burgerItem);
menu.append(burgerMenu);

burgerMenu.addEventListener("click", () => {
  burgerMenu.classList.toggle("active");
  menu.classList.toggle("active");
});

const title = createItem("h1", "title", "Nonograms");
container.append(title);

const header = createItem("div", "header");
container.append(header);

// Name puzzle
const description = createItem("span", "description");
let timer;
timer = createTimer(header);

// Main app field
const main = createItem("div", "main");
const mainArea = createItem("div", "main-area");

container.append(main);
main.append(mainArea);

// Create field for puzzle
const squareField = createItem("div", "square-field");
const leftPanel = createItem("div", "left-panel");
const topPanel = createItem("div", "top-panel");
const gameField = createItem("div", "game-field");
mainArea.append(squareField, gameField, leftPanel, topPanel);

let currentPuzzle = [];
let userMatrix = [];
let currentSize = 5;
let gameStop = false;
let puzzleName = "Smile";

// Menu Buttons
const nameBtn = [
  "Level",
  "Random game",
  "Score",
  "Save game",
  "Continue game",
  "Reset game",
  "Solution",
];

const menuBtn = nameBtn.map((item) => {
  const button = createItem("button", "button", item);
  const newClass = item.toLowerCase().replace(/\s+/g, "-");
  button.classList.add(newClass);
  return button;
});

// Game difficulty level buttons and modal
const modalBackground = createItem("div", "modal-background");
modalBackground.classList.add("none");
const modalContainer = createItem("div", "modal-container");
const modalTittle = createItem("h2", "title-2", "Select level and picture");
const levelContainer = createItem("div", "level-container");
const buttonClose = createItem("button", "button");
buttonClose.classList.add("button-close");

const btnLevel = ["5 X 5", "10 X 10", "15 X 15"];
const btnClass = ["easy", "medium", "hard"];

const listEasy = ["Smile", "Dog", "Airplane", "Zorro", "Cross"];
const listMedium = ["Clown", "Leaf", "Tree", "Cherry", "Music"];
const listHard = ["Pelican", "Yoga", "Flower", "Mouse", "Duck"];

// Create level selection buttons
const levelGame = btnLevel.map((item, index) => {
  const button = createItem("button", "button", item);
  if (btnClass[index] === "easy") {
    button.classList.add("button-active");
  }
  button.classList.add(btnClass[index], "button-levels");
  return button;
});

// Add event handlers for level selection buttons
levelGame.forEach((button) => {
  button.addEventListener("click", () => {
    levelGame.forEach((btn) => btn.classList.remove("button-active"));
    button.classList.add("button-active");

    let currentLevel = [];
    if (button.classList.contains("easy")) {
      currentLevel = listEasy;
    } else if (button.classList.contains("medium")) {
      currentLevel = listMedium;
    } else if (button.classList.contains("hard")) {
      currentLevel = listHard;
    }

    renderList(currentLevel);
  });
});

// Start random game
menuBtn[1].addEventListener("click", () => {
  menuBtn[6].classList.remove("disabled");
  const i = Math.floor(Math.random() * 15);
  const nameArr = [...listEasy, ...listMedium, ...listHard];
  puzzleName = nameArr[i];
  gameStop = false;
  resetTimer(timer);
  updateGameField(puzzleName);
  // console.log(puzzleName, i, nameArr);
});

// Open modal
const levelBtn = menuBtn[0];
levelBtn.addEventListener("click", () => {
  menuBtn[6].classList.remove("disabled");
  modalBackground.classList.remove("none");
});

// Close modal
buttonClose.addEventListener("click", () => {
  modalBackground.classList.add("none");
});

const listContainer = createItem("ul", "list-container");

// Render list puzzle
function renderList(list) {
  listContainer.innerHTML = "";
  list.forEach((item) => {
    const listItem = createItem("li", "list-item", item);
    listItem.classList.add(item);
    listItem.addEventListener("click", () => {
      const items = document.querySelectorAll(".list-item");
      items.forEach((item) => item.classList.remove("list-item-active"));
      listItem.classList.add("list-item-active");

      puzzleName = listItem.textContent;
      gameStop = false;
      resetTimer(timer);
      updateGameField(puzzleName);
      // console.log(puzzleName);
    });
    listContainer.append(listItem);
  });
}

// reset game
menuBtn[5].addEventListener("click", () => {
  menuBtn[6].classList.remove("disabled");
  gameStop = false;
  resetTimer(timer);
  userMatrix = userMatrix.map((row) => row.map(() => 0));
  document.querySelectorAll(".row-items").forEach((cell) => {
    cell.classList.remove("filled", "cross");
  });
});

squareField.append((description.textContent = puzzleName));

updateGameField(puzzleName);
renderList(listEasy);

levelContainer.append(...levelGame);
modalContainer.append(modalTittle, levelContainer, buttonClose, listContainer);
modalBackground.append(modalContainer);

const settings = createItem("div", "settings");
const soundBtn = soundElement(settings);

soundBtn.addEventListener("click", () => {
  toggleSound();
  if (soundBtn.classList.contains("volume-active")) {
    soundBtn.classList.remove("volume-active");
    soundBtn.classList.add("volume-none");
  } else {
    soundBtn.classList.add("volume-active");
    soundBtn.classList.remove("volume-none");
  }
});

// Change mode dark or light
const mode = createItem("button", "button-mode");
mode.classList.add("img-light-mode", "img-container");

settings.append(mode);
mode.addEventListener("click", () => {
  if (mode.classList.contains("img-light-mode")) {
    mode.classList.remove("img-light-mode");
    mode.classList.add("img-dark-mode");
    document.body.classList.add("dark-mode");
  } else {
    mode.classList.add("img-light-mode");
    mode.classList.remove("img-dark-mode");
    document.body.classList.remove("dark-mode");
  }
});

menu.append(...menuBtn, settings);
page.append(container, menu, modalBackground);

function renderHints(matrix) {
  const topHints = [];
  const leftHints = [];
  // Hints for top panel
  for (let j = 0; j < matrix[0].length; j += 1) {
    let count = 0;
    let hints = [];
    for (let i = 0; i < matrix.length; i += 1) {
      if (matrix[i][j] === 1) {
        count += 1;
      } else if (count > 0) {
        hints.push(count);
        count = 0;
      }
    }
    if (count > 0) {
      hints.push(count);
    }
    topHints.push(hints);
  }
  // Hints for left panel
  for (let i = 0; i < matrix.length; i += 1) {
    let count = 0;
    let hints = [];
    for (let j = 0; j < matrix[0].length; j += 1) {
      if (matrix[i][j] === 1) {
        count += 1;
      } else if (count > 0) {
        hints.push(count);
        count = 0;
      }
    }
    if (count > 0) {
      hints.push(count);
    }
    leftHints.push(hints);
  }
  return { topHints, leftHints };
}

// Update field
function updateGameField(puzzleName) {
  gameField.innerHTML = "";
  leftPanel.innerHTML = "";
  topPanel.innerHTML = "";
  squareField.innerHTML = "";
  description.textContent = puzzleName;
  squareField.append(description.textContent);
  currentPuzzle = puzzles[puzzleName];
  currentSize = currentPuzzle.length;
  // console.log(currentSize);

  userMatrix = Array.from({ length: currentSize }, () =>
    Array(currentSize).fill(0)
  );
  const { topHints, leftHints } = renderHints(currentPuzzle);
  // render top hints
  topHints.forEach((hint) => {
    const topColumns = createItem("div", "column");
    hint.forEach((number) => {
      const hintItem = createItem("div", "hint", number);
      topColumns.append(hintItem);
    });
    topPanel.append(topColumns);
  });

  // render left hints
  leftHints.forEach((hint) => {
    const leftRow = createItem("div", "row");
    hint.forEach((number) => {
      const hintItem = createItem("div", "hint", number);
      leftRow.append(hintItem);
    });
    leftPanel.append(leftRow);
  });

  // render game field
  for (let i = 0; i < currentSize; i += 1) {
    const rowField = createItem("div", "row-field");
    for (let j = 0; j < currentSize; j += 1) {
      const newRowItems = createItem("div", "row-items");
      newRowItems.setAttribute("data-id", `${i}-${j}`);

      newRowItems.addEventListener("click", () => {
        if (gameStop) return;
        menuBtn[3].classList.remove("disabled");
        if (!isTimerRunning) startTimer(timer);

        newRowItems.classList.toggle("filled");
        userMatrix[i][j] = userMatrix[i][j] === 1 ? 0 : 1;
        if (newRowItems.classList.contains("cross")) {
          newRowItems.classList.remove("cross");
        }
        if (newRowItems.classList.contains("filled")) {
          soundPlay("press-cell.mp3");
        } else {
          soundPlay("delete-cell.mp3");
        }
        setTimeout(() => {
          checkResult();
        }, 0);
      });

      newRowItems.addEventListener("contextmenu", (event) => {
        if (gameStop) return;
        menuBtn[3].classList.remove("disabled");
        event.preventDefault();
        if (!isTimerRunning) startTimer(timer);
        if (newRowItems.classList.contains("filled")) {
          newRowItems.classList.remove("filled");
        }
        newRowItems.classList.toggle("cross");
        if (newRowItems.classList.contains("cross")) {
          userMatrix[i][j] = 0;
          // console.log(userMatrix);
          soundPlay("cross.mp3");
        } else {
          soundPlay("delete-cell.mp3");
        }
      });

      rowField.append(newRowItems);
    }
    gameField.append(rowField);
  }
}

function checkResult() {
  // console.log("userMatrix", userMatrix);
  // console.log("currentPuzzle", currentPuzzle);
  if (JSON.stringify(userMatrix) === JSON.stringify(currentPuzzle)) {
    soundPlay("you-win.mp3");
    gameStop = true;
    stopTimer();
    saveScore();
    renderScore();
    gameField.addEventListener("click", (event) => {
      event.preventDefault();
    });
    gameField.addEventListener("contextmenu", (event) => {
      event.preventDefault();
    });
    menuBtn[3].classList.add("disabled");
    menuBtn[6].classList.add("disabled");

    const modalBackground = createItem("div", "modal-background");
    modalBackground.classList.remove("none");
    const modalContainer = createItem("div", "modal-container");
    const modalTittle = createItem(
      "h2",
      "title-2",
      `Great! You have solved the nonogram in ${getPastTime()} seconds!`
    );
    const buttonClose = createItem("button", "button", "Close");
    page.append(modalBackground);
    modalBackground.append(modalContainer);
    modalContainer.append(modalTittle, buttonClose);

    buttonClose.addEventListener("click", () => {
      modalBackground.remove();
    });
  }
}

function saveGame() {
  const crossMatrix = userMatrix.map((row, i) =>
    row.map((_, j) => {
      const cellItem = document.querySelector(`[data-id ="${i}-${j}"]`);
      return cellItem.classList.contains("cross");
    })
  );

  const gameData = {
    crossMatrix,
    gameStop,
    userMatrix,
    puzzleName,
    time: getPastTime(),
  };
  localStorage.setItem("currentGameSave", JSON.stringify(gameData));
}

menuBtn[3].classList.add("disabled");
// Save game
menuBtn[3].addEventListener("click", () => {
  saveGame();
  if (!isTimerRunning) {
    menuBtn[3].classList.add("disabled");
  }
});

function loadGame() {
  const saveData = localStorage.getItem("currentGameSave");
  if (!saveData) return;

  const {
    crossMatrix,
    gameStop: saveGameStop,
    userMatrix: saveUserMatrix,
    puzzleName: savePuzzleName,
    time,
  } = JSON.parse(saveData);

  //  console.log(`time: ${time}`);
  puzzleName = savePuzzleName;
  gameStop = saveGameStop;

  updateGameField(puzzleName);
  userMatrix = saveUserMatrix;
  menuBtn[3].classList.add("disabled");
  document.querySelectorAll(".row-items").forEach((cell) => {
    const [i, j] = cell.dataset.id.split("-").map(Number);
    if (userMatrix[i][j] === 1) {
      // console.log(`userMatrix : ${userMatrix[i][j]}`);
      cell.classList.add("filled");
    }
    if (crossMatrix[i][j]) {
      cell.classList.add("cross");
    }
  });
  let numTime = Number(time);
  setPastTime(numTime);
  resetSaveGameTimer(timer);
  updateTimer(timer);
  renderScore();
}

// Continue save game
menuBtn[4].addEventListener("click", () => {
  menuBtn[6].classList.remove("disabled");
  loadGame();
});

// Render solution
menuBtn[6].addEventListener("click", () => {
  gameField.addEventListener("click", (event) => {
    event.preventDefault();
  });
  gameField.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });
  stopTimer();
  gameStop = true;
  menuBtn[3].classList.add("disabled");
  document.querySelectorAll(".row-items").forEach((cell) => {
    const [i, j] = cell.dataset.id.split("-").map(Number);
    if (currentPuzzle[i][j] === 1) {
      cell.classList.add("filled");
      cell.classList.remove("cross");
    } else {
      cell.classList.remove("filled");
      cell.classList.remove("cross");
    }
  });
});

// Save score 5 games
let score = [];

function saveScore() {
  const difficult = puzzles[puzzleName].length;
  let scoreResult = JSON.parse(localStorage.getItem("gameScore")) || [];
  let scoreArr = JSON.parse(localStorage.getItem("score")) || [];
  const newScoreResult = {
    level: difficult,
    puzzle: puzzleName,
    time: getPastTime(),
  };
  if (score.length === 0) {
    score = scoreArr;
  }
  score.push(newScoreResult);
  if (score.length > 5) {
    score.shift();
  }
  scoreResult = [...score];
  scoreResult.sort((a, b) => a.time - b.time);
  localStorage.setItem("score", JSON.stringify(score));
  localStorage.setItem("gameScore", JSON.stringify(scoreResult));
  renderScore();
}

// render list score
const scoreBackground = createItem("div", "modal-background");
scoreBackground.classList.add("none");
const scoreContainer = createItem("div", "modal-container");
const scoreTittle = createItem("h2", "title-2", "Score last 5 game");
const scoreContent = createItem("div", "content");
const btnScoreClose = createItem("button", "button", "Close");
page.append(scoreBackground);
scoreBackground.append(scoreContainer);
scoreContainer.append(scoreTittle, scoreContent, btnScoreClose);

// Render saved 5 game
function renderScore() {
  const renderResult = JSON.parse(localStorage.getItem("gameScore")) || [];
  // console.log("Rendering scores:", renderResult);
  scoreContent.innerHTML = "";

  renderResult.forEach((result) => {
    const scoreItem = createItem("div", "score-item");
    let difficult;
    if (result.level === 5) {
      difficult = "Easy";
    } else if (result.level === 10) {
      difficult = "Medium";
    } else if (result.level === 15) {
      difficult = "Hard";
    }
    scoreItem.textContent = `${result.puzzle} - ${difficult} - ${result.time} sec`;
    scoreContent.append(scoreItem);
  });
}
// Close modal score
btnScoreClose.addEventListener("click", () => {
  scoreBackground.classList.add("none");
});

// Open modal score
menuBtn[2].addEventListener("click", () => {
  scoreBackground.classList.remove("none");
  renderScore();
});
