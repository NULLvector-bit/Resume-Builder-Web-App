# Resume Builder

A web app for building a resume: fill in a form on the left and watch a live, print-ready preview update on the right. Built with plain HTML, CSS and JavaScript, with no frameworks, libraries or build step.

**Live demo:** https://nullvector-bit.github.io/Resume-Builder-Web-App/

## Features

- **Form sections:** personal details, education, skills, projects and experience
- **Multiple entries:** add and remove as many education, skill, project and experience entries as you need
- **Live preview:** the resume updates as you type
- **Two templates**, switchable with one click:
  - **Template 1:** formal layout with shaded section bands
  - **Template 2:** minimal black-and-white layout with divider lines
- **Customisation:** accent colour picker and font switcher (JetBrains Mono, Lora, Manrope)
- **PDF download:** print CSS (`@media print`) outputs only the resume on a clean A4 page
- **Auto-save:** form data, template, colour and font are saved in LocalStorage, so nothing is lost on refresh
- **Responsive:** works on desktop, tablet and mobile

## Usage

1. Fill in the form. The preview updates as you type.
2. Use **Add new Entry** / **Remove Entry** to manage list sections.
3. Pick a template, accent colour and font from the toolbar.
4. Click **Download PDF**, then choose **Save as PDF** in the print dialog.

For the best PDF, keep the paper size on **A4**. If shaded bands are missing, enable **Background graphics** in the print settings.

## Run locally

No installation needed. Clone the repository and open `index.html` in a browser:

```bash
git clone https://github.com/NULLvector-bit/Resume-Builder-Web-App.git
```

An internet connection is needed for the Google Fonts; without it, the resume falls back to system fonts.

## Project structure

```
index.html
css/
  theme.css        colour variables and base styles
  app.css          toolbar, form, inputs and buttons
  preview.css      resume page and shared resume styles
  template-1.css   Template 1 layout
  template-2.css   Template 2 layout
  responsive.css   tablet and mobile layout
  print.css        A4 print / PDF output
js/
  storage.js       saving and loading with LocalStorage
  render.js        builds the live preview from form data
  form.js          reads, fills and adds/removes form entries
  customise.js     templates, accent colour, font and PDF download
  main.js          event listeners and start-up
```

## How it works

- `getFormData()` reads the whole form into one data object on every change.
- The render functions turn that object into preview elements, using `createElement` and `textContent` so user input is never treated as HTML.
- The same object is saved to LocalStorage (debounced while typing), and `fillForm()` restores it on page load.
- Templates are CSS classes (`template-1` / `template-2`) on the preview; switching templates only swaps the class.
- The accent colour and font are CSS custom properties (`--accent`, `--font`) set from JavaScript.

## Credits

- Dark UI theme adapted from codefronts.com, "Dark mode UI with data-theme attribute override" (MIT License)
- Fonts from [Google Fonts](https://fonts.google.com/): JetBrains Mono, Lora, Manrope
