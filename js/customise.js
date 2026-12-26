const preview = document.querySelector(".resume-preview");
const templateButtons = document.querySelectorAll(".template-button");
document.querySelector(".download-button").addEventListener("click", () => {
  window.print();
});
const TEMPLATES = ["template-1", "template-2"];

function applyTemplate(template) {
  if (!TEMPLATES.includes(template)) template = "template-1";
  preview.classList.remove(...TEMPLATES);
  preview.classList.add(template);
  templateButtons.forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.template === template);
  });
}

applyTemplate(localStorage.getItem(storageKey("template")));

templateButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyTemplate(button.dataset.template);
    localStorage.setItem(storageKey("template"), button.dataset.template);
  });
});
const fontPicker = document.querySelector(".font-picker");

const FONTS = [...fontPicker.options].map((option) => option.value);

function applyFont(font) {
  if (!FONTS.includes(font)) font = FONTS[0];
  preview.style.setProperty("--font", font);
  fontPicker.value = font;
}

const savedFont = localStorage.getItem(storageKey("font"));
if (savedFont) applyFont(savedFont);

fontPicker.addEventListener("change", () => {
  applyFont(fontPicker.value);
  localStorage.setItem(storageKey("font"), fontPicker.value);
});
const accentPicker = document.querySelector(".accent-picker");

const DEFAULT_ACCENT = "#111111";

function applyAccent(color) {
  if (!/^#[0-9a-f]{6}$/i.test(color)) color = DEFAULT_ACCENT;
  preview.style.setProperty("--accent", color);
  accentPicker.value = color;
}

const savedAccent = localStorage.getItem(storageKey("accent"));
if (savedAccent) applyAccent(savedAccent);

accentPicker.addEventListener("input", () => {
  applyAccent(accentPicker.value);
  localStorage.setItem(storageKey("accent"), accentPicker.value);
});
