let saveTimer;

function saveData(data) {
  localStorage.setItem("resumeData", JSON.stringify(data));
}
function scheduleSave(data) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveData(data);
  }, 500);
}
function loadData() {
  const saved = localStorage.getItem("resumeData");
  if (!saved) return null;
  return JSON.parse(saved);
}
