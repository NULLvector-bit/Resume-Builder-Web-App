const preview = document.querySelector(".resume-preview");
const templateButtons = document.querySelectorAll(".template-button");
document.querySelector(".download-button").addEventListener("click", () => {
  window.print();
});
function applyTemplate(template) {
  preview.classList.remove("template-1", "template-2");
  preview.classList.add(template);
  templateButtons.forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.template === template);
  });
}

applyTemplate(localStorage.getItem("template") || "template-1");

templateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyTemplate(button.dataset.template);
    localStorage.setItem("template", button.dataset.template);
  });
});
const fontPicker = document.querySelector(".font-picker");

function applyFont(font) {
  preview.style.setProperty("--font", font);
  fontPicker.value = font;
}

const savedFont = localStorage.getItem("font");
if (savedFont) applyFont(savedFont);

fontPicker.addEventListener("change", () => {
  applyFont(fontPicker.value);
  localStorage.setItem("font", fontPicker.value);
});
const accentPicker = document.querySelector(".accent-picker");

function applyAccent(color) {
  preview.style.setProperty("--accent", color);
  accentPicker.value = color;
}

const savedAccent = localStorage.getItem("accent");
if (savedAccent) applyAccent(savedAccent);

accentPicker.addEventListener("input", () => {
  applyAccent(accentPicker.value);
  localStorage.setItem("accent", accentPicker.value);
});
