import { createItem } from "./element.js";
let timeInterval;
let pastTime = 0;
export let isTimerRunning = false;

export function updateTimer(timer) {
  pastTime += 1;
  const minute = Math.floor(pastTime / 60)
    .toString()
    .padStart(2, "0");
  const second = (pastTime % 60).toString().padStart(2, "0");
  timer.textContent = `${minute}:${second}`;
}

export function startTimer(timer) {
  if (!isTimerRunning) {
    isTimerRunning = true;
    timeInterval = setInterval(() => updateTimer(timer), 1000);
  }
}

export function stopTimer() {
  clearInterval(timeInterval);
  isTimerRunning = false;
}

export function createTimer(container) {
  const timer = createItem("span", "timer", "00 : 00");
  container.append(timer);
  return timer;
}

export function getPastTime() {
  const minute = Math.floor(pastTime / 60)
    .toString()
    .padStart(2, "0");
  const second = (pastTime % 60).toString().padStart(2, "0");

  return `${minute}:${second}`;
}
