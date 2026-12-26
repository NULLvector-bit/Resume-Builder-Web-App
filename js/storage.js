let saveTimer;

const STORAGE_PREFIX = "resume-builder:";

function storageKey(name) {
  return STORAGE_PREFIX + name;
}

function saveData(data) {
  localStorage.setItem(storageKey("data"), JSON.stringify(data));
}
function scheduleSave(data) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveData(data);
  }, 500);
}
function loadData() {
  const saved = localStorage.getItem(storageKey("data"));
  if (!saved) return null;

  try {
    const data = JSON.parse(saved);
    return isValidData(data) ? data : null;
  } catch {
    return null;
  }
}

function isString(value) {
  return typeof value === "string";
}

function hasStringFields(object, fields) {
  return (
    object !== null &&
    typeof object === "object" &&
    fields.every((field) => isString(object[field]))
  );
}

function isValidData(data) {
  if (data === null || typeof data !== "object") return false;

  if (
    !hasStringFields(data.details, [
      "name",
      "email",
      "phone",
      "city",
      "jobtitle",
      "summary",
    ])
  ) {
    return false;
  }

  const listFields = {
    education: ["institution", "degree", "start", "end", "grade", "location"],
    projects: ["name", "summary", "tools", "link"],
    experience: ["company", "role", "start", "end", "description", "location"],
  };

  for (const [list, fields] of Object.entries(listFields)) {
    if (!Array.isArray(data[list])) return false;
    if (!data[list].every((item) => hasStringFields(item, fields))) {
      return false;
    }
  }

  if (!data.education.every((item) => typeof item.ended === "boolean")) {
    return false;
  }
  if (!data.experience.every((item) => typeof item.ended === "boolean")) {
    return false;
  }

  return Array.isArray(data.skills) && data.skills.every(isString);
}

function clearSavedData() {
  ["data", "template", "font", "accent"].forEach((name) => {
    localStorage.removeItem(storageKey(name));
  });
}
