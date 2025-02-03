import { createItem } from "./element.js";

let isSoundEnabled = true;

export function soundPlay(soundFile) {
  if (!isSoundEnabled) return;
  const sound = new Audio(`./assets/sounds/${soundFile}`);
  sound.play();
}

export function toggleSound() {
  isSoundEnabled = !isSoundEnabled;
}

export function soundElement(container) {
  const soundBtn = createItem("button", "button");
  soundBtn.classList.add("sound-btn", "img-container", "volume-active");
  container.append(soundBtn);
  return soundBtn;
}
