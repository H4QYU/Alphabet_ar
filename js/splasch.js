const splash = document.getElementById("splash-screen");
const codeEl = document.getElementById("code-animation");
const creatorText = document.getElementById("creator-text");
const container = document.querySelector(".container");

// نص الأكواد المزيفة لتظهر وكأن الموقع يُبنى
const codeLines = [
  "<!DOCTYPE html>",
  "<html lang='ar'>",
  "<head>",
  "  <meta charset='UTF-8'>",
  "  <title>تعلم الحروف العربية</title>",
  "  <link rel='stylesheet' href='css/style.css'>",
  "</head>",
  "<body>",
  "  <div class='container'>",
  "    <header>تعلم الحروف العربية</header>",
  "    <main id='letters-container'></main>",
  "  </div>",
  "</body>",
  "</html>"
];

let currentLine = 0;
let currentChar = 0;

function typeCode() {
  if (currentLine < codeLines.length) {
    const line = codeLines[currentLine];
    codeEl.textContent += line[currentChar] || "";
    currentChar++;
    if (currentChar >= line.length) {
      codeEl.textContent += "\n";
      currentLine++;
      currentChar = 0;
    }
    setTimeout(typeCode, 30); // سرعة الكتابة
  } else {
    // بعد الانتهاء من كتابة الأكواد
    creatorText.style.opacity = 1;
    setTimeout(() => {
      splash.style.opacity = 0;
      splash.style.transition = "opacity 0.5s ease";
      setTimeout(() => {
        splash.style.display = "none";
        container.style.display = "block";
      }, 500);
    }, 800);
  }
}

typeCode();