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
