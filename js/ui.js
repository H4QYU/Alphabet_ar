export const UI = {
  renderLetters(container, letters) {
    container.innerHTML = "";
    Object.keys(letters).forEach(letter => {
      const el = document.createElement("div");
      el.className = "letter-card";
      el.textContent = letter;
      el.addEventListener("click", () => {
        window.location.href = `letter.html?l=${letter}`;
      });
      container.appendChild(el);
    });
  },

  filterLetters(container, letters, query) {
    const filtered = Object.keys(letters).filter(l => l.includes(query));
    UI.renderLetters(container, filtered.reduce((obj, key) => { obj[key]=letters[key]; return obj; }, {}));
  },

  renderLetter(letterKey, data) {
    document.getElementById("letter").textContent = letterKey;
    document.getElementById("letter-name").textContent = data.name.en;
  },

  renderSounds(container, sounds) {
    container.innerHTML = "";
    sounds.forEach(sound => {
      const card = document.createElement("div");
      card.className = "sound-card";
      card.innerHTML = `
        <div class="form">${sound.form}</div>
        <div class="latin">${sound.latin}</div>
        <div class="example">${sound.example}</div>
      `;
      container.appendChild(card);
    });
  }
};