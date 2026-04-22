import { LETTERS } from "./data.js";
import { UI } from "./ui.js";

document.addEventListener("DOMContentLoaded", () => {
  // كود الصفحة الرئيسية
  if (document.getElementById("letters-container")) initHomePage();
  if (document.getElementById("letter")) initLetterPage();
});

function initHomePage() {
  const containerLetters = document.getElementById("letters-container");
  const searchInput = document.getElementById("search");
  UI.renderLetters(containerLetters, LETTERS);

  searchInput.addEventListener("input", e => {
    const query = e.target.value.trim();
    UI.filterLetters(containerLetters, LETTERS, query);
  });
}

function initLetterPage() {
  const params = new URLSearchParams(window.location.search);
  const letterKey = params.get("l");
  if (!letterKey || !LETTERS[letterKey]) return;

  const letterData = LETTERS[letterKey];
  const letterEl = document.getElementById("letter");
  const soundsContainer = document.getElementById("sounds-container");

  letterEl.textContent = letterKey;
  UI.renderLetter(letterKey, letterData);
  UI.renderSounds(soundsContainer, letterData.sounds);
}