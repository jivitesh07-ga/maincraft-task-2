# SkillWave — Multi-Page Website

**MainCrafts Full Stack Web Development Internship | Task 2**

SkillWave is a demonstration digital studio website. This project extends the Task 1 landing page into a professional, responsive three-page site with shared navigation and JavaScript contact-form validation.

## Pages

| Page | File | Content |
| --- | --- | --- |
| Home | `index.html` | Hero, four feature cards, three service cards and calls to action |
| About | `about.html` | Company concept, mission, vision and development process |
| Contact | `contact.html` | Name, email and message form with validation alerts and inline feedback |

## Getting started (VS Code)

1. Extract the ZIP and open the **skillwave-task-2** folder in VS Code.
2. Open `index.html` directly in your browser, or install the Live Server VS Code extension.
3. With Live Server, right-click `index.html` and select **Open with Live Server**.
4. Use the navigation links to switch between the three pages.

No npm, server installation, database, API keys or build step is needed. An internet connection is used for Google Fonts; system fonts are available as fallbacks. The icons are included locally.

## Project structure

```text
skillwave-task-2/
├── index.html
├── about.html
├── contact.html
├── style.css
├── script.js
├── assets/
│   ├── favicon.svg
│   ├── bolt.svg
│   ├── mobile.svg
│   ├── layers.svg
│   └── shield.svg
├── README.md
└── .gitignore
```

## How it works

- **HTML5:** Each page is its own HTML document with semantic header, navigation, main content and footer. Relative links connect the pages and service sections.
- **CSS3:** All three pages share a single stylesheet. Flexbox handles navigation and button groups; CSS Grid handles the hero, cards and contact layout. Media queries adjust layouts at 600px, 850px and 1050px, including an extra-small-screen rule.
- **JavaScript:** A shared script controls the mobile menu, Services dropdown and contact form. Active navigation links use `aria-current`. Escape and outside clicks close menus.
- **Form validation:** `event.preventDefault()` stops normal posting. The validator trims whitespace, checks required fields and email format, displays an alert for missing or invalid inputs, highlights errors and focuses the first invalid field. A valid submission resets the form and displays a visible confirmation. A live character counter tracks the message length (maximum 1200).
- **Service-specific links:** Clicking a service's contact link supplies a URL parameter that changes the message placeholder. It does not automatically submit or store anything.

**Important:** This is a client-side exercise. The contact form does not send or persist messages, and SkillWave is a fictional company concept, not an official MainCrafts website. A real contact form would require a backend and server-side validation.

## Task 2 checklist

- [x] Home page with hero, services and features.
- [x] About page containing information about the company.
- [x] Contact page with Name, Email and Message inputs.
- [x] Responsive, shared navigation linking all three pages.
- [x] JavaScript alerts for missing inputs.
- [x] Email-format validation and clear success/error feedback.
- [x] CSS Grid and Flexbox for responsive layouts.
- [x] Professional styling consistent with the Task 1 color palette.

## Test it before submitting

| Test | Expected behavior |
| --- | --- |
| Visit About and Contact from Home | Correct page loads with active navigation styling |
| Open Services, choose a service | Home scrolls to the corresponding service card |
| Click Get started or any Discuss service link | Contact opens; service links set a relevant message prompt |
| Submit with all inputs empty | JavaScript alert, inline errors, focus moves to Name |
| Enter whitespace in Name or Message | Validation rejects the missing content |
| Enter an invalid email, e.g. `invalid-email` | Alert and visible email-format error |
| Enter a valid sample: name, `sample@example.com`, message | Form clears and shows local-validation success |
| Use browser responsive design mode (320px, 390px, 768px) | No horizontal overflow and a collapsible navigation menu |
| Press Escape with a menu open | Menu closes and button receives focus |

The main navigation, Services dropdown, three page layouts, missing-field alert, malformed-email alert, valid-form confirmation, character counter and service-specific contact prompt were checked in Chrome. Layouts were inspected at desktop width and in narrow/tablet preview frames. You should also run the manual checks on your own laptop before submission.

## Optional: GitHub and GitHub Pages

Create an empty repository on GitHub, for example `skillwave-task-2`. If you already have a Task 1 repository, keep this as a separate repository unless your mentor wants you to update Task 1.

From a terminal in the extracted project folder:

```powershell
git init
git add .
git commit -m "Complete SkillWave multi-page internship task"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/skillwave-task-2.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. Use your existing GitHub login when prompted. If the repository already contains commits, inspect them before merging — do not force-push.

For a public repository, open **Settings > Pages**. Choose **Deploy from a branch**, select `main` and `/ (root)`, and save. When the deployment is complete, submit the repository link and the live Pages URL. No site was deployed automatically as part of this ZIP.

## Design credits

- Typography: Google Fonts — Manrope and Space Grotesk.
- Color palette: based on the original Task 1 dark navy, lavender and cyan palette: https://coolors.co/0b1020-131b30-a78bfa-67e8f9-f3f5ff
- Four feature icons: Font Awesome Free 6.7.2 by Fonticons, Inc.; CC BY 4.0. See https://fontawesome.com/license/free. Icons were reused from Task 1 and recolored for this design.
- The brand mark and interface illustrations are original HTML/CSS designs for this demonstration.
