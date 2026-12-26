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

const saved = loadData();
if (saved) {
  fillForm(saved);
  renderPreview(saved);
}
