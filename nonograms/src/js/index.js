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

// Create field for puzzle
const squareField = createItem("div", "square-field");
const leftPanel = createItem("div", "left-panel");
const topPanel = createItem("div", "top-panel");
const gameField = createItem("div", "game-field");

mainArea.append(squareField, topPanel, leftPanel, gameField);

function createElementField(level, classELem) {
  let elements = [];
  for (let i = 0; i < level; i += 1) {
    const newElement = createItem("div", `${classELem}`);
    elements.push(newElement);
  }
  return elements;
}
const topColumns = createElementField(5, "column");
topPanel.append(...topColumns);

const leftRow = createElementField(5, "row");
leftPanel.append(...leftRow);

const fieldItems = createElementField(25, 'field-Items')
gameField.append(...fieldItems);
