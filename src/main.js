import "./style.css";
import { annotateText } from "./pinyin.js";

const input = document.querySelector("#word-input");
const layer = document.querySelector("#annotation-layer");
const sayButton = document.querySelector("#say-button");
const clearButton = document.querySelector("#clear-button");
let composing = false;

function render(text = input.value) {
  layer.replaceChildren();
  if (!text) {
    sayButton.disabled = true;
    return;
  }

  const line = document.createElement("div");
  line.className = "annotated-line";
  annotateText(text).forEach(({ character, pinyin, chinese }) => {
    if (character === "\n") {
      line.append(document.createElement("br"));
      return;
    }
    const punctuation = /^\p{P}+$/u.test(character);
    if (punctuation && line.lastElementChild) {
      const glyph = document.createElement("span");
      glyph.className = "glyph punctuation-glyph";
      glyph.textContent = character;
      line.lastElementChild.append(glyph);
      return;
    }

    const word = document.createElement("span");
    word.className = chinese ? "word chinese-word" : "word";
    if (pinyin) {
      const pronunciation = document.createElement("span");
      pronunciation.className = "pronunciation";
      pronunciation.textContent = pinyin;
      word.append(pronunciation);
    }
    const glyph = document.createElement("span");
    glyph.className = "glyph";
    glyph.textContent = character;
    word.append(glyph);
    line.append(word);
  });
  const caret = document.createElement("span");
  caret.className = "visual-caret";
  caret.setAttribute("aria-hidden", "true");
  line.append(caret);
  layer.append(line);
  sayButton.disabled = !("speechSynthesis" in window);
}

function speak() {
  if (!("speechSynthesis" in window) || !input.value.trim()) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(input.value);
  utterance.lang = /\p{Script=Han}/u.test(input.value) ? "zh-CN" : "en-US";
  utterance.rate = 0.7;
  window.speechSynthesis.speak(utterance);
}

input.addEventListener("compositionstart", () => { composing = true; });
input.addEventListener("compositionend", () => {
  composing = false;
  render();
});
input.addEventListener("input", () => {
  if (!composing) render();
});
sayButton.addEventListener("click", speak);
clearButton.addEventListener("click", () => {
  window.speechSynthesis?.cancel();
  input.value = "";
  render();
  input.focus();
});

render();
