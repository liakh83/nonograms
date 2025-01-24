import { createItem } from "./element.js";

const page = createItem("div", "page");
document.body.append(page);

const container = createItem("div", "container");
page.append(container);

const title = createItem("h1", "title", "Nonograms");
container.append(title);

const header = createItem("div", "header");
container.append(header);

// Name nanograms
let chapter = "text";
const description = createItem("span", "description", `${chapter}`);

let time = "00 : 00";
const timer = createItem("span", "timer", `${time}`);
header.append(description, timer);

const main = createItem("div", "main");
container.append(main);

const menu = createItem("div", "menu");

const mainArea = createItem("div", "main-area");
main.append(menu, mainArea);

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
// const hard = 15;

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



