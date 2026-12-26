const resume = document.querySelector(".resume-form");
let saveTimer;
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
function renderPreview(data) {
  renderDetails(data.details);

  document
    .querySelector(".skills-preview")
    .replaceChildren(...renderSkills(data.skills));

  document
    .querySelector(".education-preview")
    .replaceChildren(...renderEducation(data.education));

  document
    .querySelector(".project-preview")
    .replaceChildren(...renderProjects(data.projects));
  document
    .querySelector(".experience-preview")
    .replaceChildren(...renderExperience(data.experience));
}

function getFormData() {
  const details = document.querySelector(".details");

  return {
    details: {
      name: details.querySelector(".name").value,
      email: details.querySelector(".email").value,
      phone: details.querySelector(".phone").value,
      city: details.querySelector(".city").value,
      jobtitle: details.querySelector(".jobtitle").value,
      summary: details.querySelector(".summary").value,
    },

    education: [...document.querySelectorAll(".education-entry")].map(
      (entry) => ({
        institution: entry.querySelector(".institution").value,
        degree: entry.querySelector(".degree").value,
        start: entry.querySelector(".edu-start").value,
        end: entry.querySelector(".edu-end").value,
        ended: entry.querySelector(".edu-ended").checked,
        grade: entry.querySelector(".grade").value,
        location: entry.querySelector(".edu-location").value,
      }),
    ),

    skills: [...document.querySelectorAll(".skills-entry")].map(
      (entry) => entry.querySelector(".skill").value,
    ),

    projects: [...document.querySelectorAll(".project-entry")].map((entry) => ({
      name: entry.querySelector(".project-name").value,
      summary: entry.querySelector(".project-summary").value,
      tools: entry.querySelector(".tools").value,
      link: entry.querySelector(".link").value,
    })),

    experience: [...document.querySelectorAll(".experience-entry")].map(
      (entry) => ({
        company: entry.querySelector(".company").value,
        role: entry.querySelector(".role").value,
        start: entry.querySelector(".exp-start").value,
        end: entry.querySelector(".exp-end").value,
        ended: entry.querySelector(".exp-ended").checked,
        description: entry.querySelector(".description").value,
        location: entry.querySelector(".exp-location").value,
      }),
    ),
  };
}

function renderDetails(details) {
  document.querySelector(".name-preview").textContent = details.name;
  document.querySelector(".jobtitle-preview").textContent = details.jobtitle;
  document.querySelector(".email-preview").textContent = details.email;
  document.querySelector(".phone-preview").textContent = details.phone;
  document.querySelector(".city-preview").textContent = details.city;
  document.querySelector(".summary-preview").textContent = details.summary;
}

function renderSkills(skills) {
  return skills
    .filter((skill) => skill.trim() !== "")
    .map((skill) => {
      const item = document.createElement("div");
      item.textContent = skill;
      return item;
    });
}

function renderEducation(educations) {
  return educations
    .filter(
      (education) =>
        education.institution.trim() !== "" ||
        education.degree.trim() !== "" ||
        education.grade.trim() !== "" ||
        education.location.trim() !== "" ||
        education.start.trim() !== "" ||
        education.end.trim() !== "",
    )
    .map((education) => {
      const wrapper = document.createElement("div");
      wrapper.classList.add("education-item");

      const institution = document.createElement("div");
      institution.classList.add("education-item-institution");
      institution.textContent = education.institution;

      const degree = document.createElement("div");
      degree.classList.add("education-item-degree");
      degree.textContent = education.degree;

      const dates = document.createElement("div");
      dates.classList.add("education-item-dates");
      dates.textContent = formatDates(
        education.start,
        education.end,
        education.ended,
      );

      const grade = document.createElement("div");
      grade.classList.add("education-item-grade");
      grade.textContent = education.grade;

      const location = document.createElement("div");
      location.classList.add("education-item-location");
      location.textContent = education.location;

      wrapper.append(institution, degree, dates, grade, location);

      return wrapper;
    });
}

function renderProjects(projects) {
  return projects
    .filter(
      (project) =>
        project.name.trim() !== "" ||
        project.summary.trim() !== "" ||
        project.tools.trim() !== "" ||
        project.link.trim() !== "",
    )
    .map((project) => {
      const wrapper = document.createElement("div");
      wrapper.classList.add("project-item");

      const name = document.createElement("div");
      name.classList.add("project-item-name");
      name.textContent = project.name;

      const summary = document.createElement("div");
      summary.classList.add("project-item-summary");
      summary.textContent = project.summary;

      const tools = document.createElement("div");
      tools.classList.add("project-item-tools");
      tools.textContent = project.tools;

      wrapper.append(name, summary, tools);

      if (project.link.trim() !== "") {
        const link = document.createElement("a");
        link.classList.add("project-item-link");
        link.textContent = project.link;

        if (
          project.link.startsWith("https://") ||
          project.link.startsWith("http://")
        ) {
          link.href = project.link;
        }

        link.target = "_blank";
        link.rel = "noopener";
        wrapper.append(link);
      }

      return wrapper;
    });
}

function renderExperience(experiences) {
  return experiences
    .filter(
      (experience) =>
        experience.company.trim() !== "" ||
        experience.role.trim() !== "" ||
        experience.description.trim() !== "" ||
        experience.location.trim() !== "" ||
        experience.start.trim() !== "" ||
        experience.end.trim() !== "",
    )
    .map((experience) => {
      const wrapper = document.createElement("div");
      wrapper.classList.add("experience-item");

      const role = document.createElement("div");
      role.classList.add("experience-item-role");
      role.textContent = experience.role;

      const company = document.createElement("div");
      company.classList.add("experience-item-company");
      company.textContent = experience.company;

      const dates = document.createElement("div");
      dates.classList.add("experience-item-dates");
      dates.textContent = formatDates(
        experience.start,
        experience.end,
        experience.ended,
      );

      const location = document.createElement("div");
      location.classList.add("experience-item-location");
      location.textContent = experience.location;

      const description = document.createElement("div");
      description.classList.add("experience-item-description");
      description.textContent = experience.description;

      wrapper.append(role, company, dates, location, description);

      return wrapper;
    });
}
function formatDates(start, end, ended) {
  if (start.trim() === "") return "";

  if (ended) {
    return `${start} – ${end}`;
  }

  return `${start} – Present`;
}
function addEntry(button) {
  const section = button.parentElement;
  const entries = section.querySelectorAll(".entry");
  const lastEntry = entries[entries.length - 1];
  if (!lastEntry) return;

  const newEntry = lastEntry.cloneNode(true);

  newEntry.querySelectorAll("input").forEach((input) => {
    if (input.type === "checkbox") {
      input.checked = false;
    } else {
      input.value = "";
    }
  });

  lastEntry.after(newEntry);
}
function removeEntry(button) {
  const entry = button.closest(".entry");
  if (!entry) return;

  const section = entry.parentElement;
  const entries = section.querySelectorAll(".entry");

  if (entries.length <= 1) return;

  entry.remove();
}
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
function matchEntryCount(sectionSelector, count) {
  const section = document.querySelector(sectionSelector);
  const addButton = section.querySelector(".add");

  while (section.querySelectorAll(".entry").length < count) {
    addEntry(addButton);
  }
}
function fillForm(data) {
  const details = document.querySelector(".details");
  details.querySelector(".name").value = data.details.name;
  details.querySelector(".email").value = data.details.email;
  details.querySelector(".phone").value = data.details.phone;
  details.querySelector(".city").value = data.details.city;
  details.querySelector(".jobtitle").value = data.details.jobtitle;
  details.querySelector(".summary").value = data.details.summary;

  matchEntryCount(".education", data.education.length);
  const educationEntries = document.querySelectorAll(".education-entry");
  data.education.forEach((education, index) => {
    const entry = educationEntries[index];
    entry.querySelector(".institution").value = education.institution;
    entry.querySelector(".degree").value = education.degree;
    entry.querySelector(".edu-start").value = education.start;
    entry.querySelector(".edu-end").value = education.end;
    entry.querySelector(".edu-ended").checked = education.ended;
    entry.querySelector(".grade").value = education.grade;
    entry.querySelector(".edu-location").value = education.location;
  });

  matchEntryCount(".skills", data.skills.length);
  const skillEntries = document.querySelectorAll(".skills-entry");
  data.skills.forEach((skill, index) => {
    skillEntries[index].querySelector(".skill").value = skill;
  });

  matchEntryCount(".project", data.projects.length);
  const projectEntries = document.querySelectorAll(".project-entry");
  data.projects.forEach((project, index) => {
    const entry = projectEntries[index];
    entry.querySelector(".project-name").value = project.name;
    entry.querySelector(".project-summary").value = project.summary;
    entry.querySelector(".tools").value = project.tools;
    entry.querySelector(".link").value = project.link;
  });

  matchEntryCount(".experience", data.experience.length);
  const experienceEntries = document.querySelectorAll(".experience-entry");
  data.experience.forEach((experience, index) => {
    const entry = experienceEntries[index];
    entry.querySelector(".company").value = experience.company;
    entry.querySelector(".role").value = experience.role;
    entry.querySelector(".exp-start").value = experience.start;
    entry.querySelector(".exp-end").value = experience.end;
    entry.querySelector(".exp-ended").checked = experience.ended;
    entry.querySelector(".description").value = experience.description;
    entry.querySelector(".exp-location").value = experience.location;
  });
}
const saved = loadData();
if (saved) {
  fillForm(saved);
  renderPreview(saved);
}
