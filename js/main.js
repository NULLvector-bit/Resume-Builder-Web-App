const resume = document.querySelector(".resume-form");

resume.addEventListener("input", () => {
  const data = getFormData();
  renderPreview(data);
  scheduleSave(data);
});
resume.addEventListener("click", (event) => {
  const addButton = event.target.closest(".add");
  const removeButton = event.target.closest(".remove");
  if (!addButton && !removeButton) return;
  if (addButton) addEntry(addButton);
  if (removeButton) removeEntry(removeButton);
  const data = getFormData();
  renderPreview(data);
  scheduleSave(data);
});
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    clearTimeout(saveTimer);
    saveData(getFormData());
  }
});

function resetApp() {
  clearTimeout(saveTimer);

  resume.querySelectorAll(".entry:not(:first-of-type)").forEach((entry) => {
    entry.remove();
  });
  resume.querySelectorAll("input").forEach((input) => {
    if (input.type === "checkbox") {
      input.checked = false;
    } else {
      input.value = "";
    }
  });

  applyTemplate("template-1");
  applyFont(FONTS[0]);
  applyAccent(DEFAULT_ACCENT);

  clearSavedData();
  renderPreview(getFormData());
}

document.querySelector(".clear-button").addEventListener("click", () => {
  const confirmed = confirm(
    "Delete everything you've entered and reset the resume? This can't be undone.",
  );
  if (confirmed) resetApp();
});

const saved = loadData();
if (saved) {
  fillForm(saved);
  renderPreview(saved);
}
