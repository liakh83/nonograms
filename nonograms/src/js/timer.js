import { createItem } from "./element.js";
let timeInterval;
 let pastTime = 0;
export let isTimerRunning = false;

export function setPastTime(time) {
  pastTime = time;
  // console.log(`inside function setPast ${pastTime}`)
return pastTime;
}
export function updateTimer(timer) {
  // console.log(`inside function updateTimer ${pastTime}`)
  pastTime += 1;
  // console.log(pastTime);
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

export function resetSaveGameTimer() {
  isTimerRunning = false;
  clearInterval(timeInterval);
}

export function resetTimer(timer) {
  pastTime = 0;
  isTimerRunning = false;
  timer.textContent = "00:00";
  clearInterval(timeInterval);
}

export function createTimer(container) {
  const timer = createItem("span", "timer", "00:00");
  container.append(timer);
  return timer;
}

export function getPastTime() {
  const second = pastTime;
  return second;
}
