import { createItem } from "./element.js";
import { puzzles } from "./puzzles.js";

const page = createItem("div", "page");
document.body.append(page);

const container = createItem("div", "container");
const menu = createItem("div", "menu");

const title = createItem("h1", "title", "Nonograms");
container.append(title);

const header = createItem("div", "header");
container.append(header);

// Name nanograms
let chapter = "text";
const description = createItem("span", "description", `${chapter}`);

// Timer start game
let time = "00 : 00";
const timer = createItem("span", "timer", `${time}`);
header.append(description, timer);

// Main app field
const main = createItem("div", "main");
const mainArea = createItem("div", "main-area");

container.append(main);
main.append(mainArea);

const topArea = createItem("div", "top-area");
const bottomArea = createItem("div", "bottom-area");
mainArea.append(topArea, bottomArea);

// Create field for puzzle
const squareField = createItem("div", "square-field");
const leftPanel = createItem("div", "left-panel");
const topPanel = createItem("div", "top-panel");
const gameField = createItem("div", "game-field");

topArea.append(squareField, topPanel);
bottomArea.append(leftPanel, gameField);

const easy = 5;
const medium = 10;
const hard = 15;

function createElementField(level, classELem) {
  let elements = [];
  for (let i = 0; i < level; i += 1) {
    const newElement = createItem("div", `${classELem}`);
    elements.push(newElement);
  }
  return elements;
}
const topColumns = createElementField(easy, "column");
topPanel.append(...topColumns);

const leftRow = createElementField(easy, "row");
leftPanel.append(...leftRow);

// Game field
function createMatrixField(row, column) {
  for (let i = 0; i < row; i += 1) {
    const rowField = createItem("div", "row-field");
    for (let j = 0; j < column; j += 1) {
      const newRowItems = createItem("div", "row-Items");
      newRowItems.setAttribute("id", `${i}-${j}`);
      rowField.append(newRowItems);
    }
    gameField.append(rowField);
  }
  return gameField;
}

createMatrixField(easy, easy);

// Menu Buttons
const nameBtn = [
  "level",
  "Random game",
  "Score",
  "Save game",
  "Continue game",
  "Reset",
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

// Open modal
const levelBtn = menuBtn[0];
levelBtn.addEventListener("click", () => {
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
      let puzzleName = listItem.textContent;
      const puzzleData = puzzles[puzzleName];
      renderHints(puzzleData);
      console.log(renderHints(puzzleData));
    });
    listContainer.append(listItem);
  });
}

renderList(listEasy);

levelContainer.append(...levelGame);
modalContainer.append(modalTittle, levelContainer, buttonClose, listContainer);
modalBackground.append(modalContainer);

menu.append(...menuBtn);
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
      if(matrix[i][j] === 1) {
        count += 1;
      } else if(count > 0) {
        hints.push(count);
        count = 0;
      }
    }
    if(count > 0) {
      hints.push(count);
    }
    leftHints.push(hints)
  }
  return {topHints, leftHints}
}
