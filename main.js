const resume = document.querySelector(".resume-form");
resume.addEventListener("input", () => {
  renderPreview(getFormData());
});
function renderPreview(data) {
  console.log(data);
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
function renderEducation(education) {}
function renderSkills(skills) {
  return skills
    .filter((skill) => skill.trim() !== "")
    .map((skill) => {
      const item = document.createElement("div");
      item.textContent = skill;
      return item;
    });
}
function renderProjects(data) {}
function renderExperience(data) {}
