# Antigravity prompt for Faiz Alam Ansari’s portfolio

Act as a senior product designer and frontend engineer. Work directly in this extracted project. Build and verify the finished site in the workspace. The deliverable is a recruiter-ready portfolio for **Faiz Alam Ansari**, an M.Sc. Computer Science student at MIT World Peace University, Pune, focused on full-stack and backend development. The primary visitor should be able to understand my background, inspect a project and reach me within a minute.

## Start with the supplied files

- `site/index.html`, `site/projects.html`, `site/styles.css` and `site/site.js` are the working local site. Use their verified copy, links and behaviors as a baseline.
- `site/assets/Faiz_Resume.pdf` is my résumé. Use it as the authority for education, certifications and campus leadership.
- `site/assets/faiz-portrait.jpeg` is the approved homepage photo. It shows me in a pink shirt facing the camera. Keep my face clear at all viewports. `references/alternate-portrait.jpeg` is available for an optional secondary photo. Preserve the original photos.
- `site/assets/edupredict.webp` is a real EduPredict landing-page screenshot. The checked project details are in `site/projects.html`.
- `references/01-editorial-portrait.png`, `02-atmospheric-dark.png` and `03-clear-light-layout.png` are visual references. Borrow their portrait placement, use of contrast, lighting and hierarchy while building an original identity.

## Design and content

Use a restrained charcoal and violet palette, oversized editorial typography, a strong portrait composition and generous spacing. Carry the same visual identity into a crisp light theme. Use subtle motion with a reduced-motion alternative. Give priority to legibility and the work itself.

1. **Hero.** Feature my full name, developer focus, current university and internship availability. Provide clear links to selected work and the downloadable résumé, followed by GitHub, LinkedIn and email.
2. **Selected work.** Lead with EduPredict, then EduVault and Railway Ticket Booking. Give each project a case study with its problem, implemented features, my contribution and stack. EduPredict is a team project I led. Describe its placement feature as a prototype trained on generated data that still needs institutional validation. Use the actual EduPredict screenshot. Add other project screenshots or repository and demo links only when the files establish them.
3. **About and skills.** Describe my path from a B.Sc. in IT to an M.Sc. in Computer Science, and my interest in dependable web applications, backend logic and structured data. Group demonstrated skills using the résumé and the current project's documented stack.
4. **Education and leadership.** Show MIT-WPU and BMIIT, Uka Tarsadia University, with the supplied dates and verified details. Include my General Secretary role, campus responsibilities, certifications and a short personal note about cycling, music or travel.
5. **Contact.** Provide working email, LinkedIn and GitHub links. If there is no configured contact service, keep the validated form and label its submit button “Open email draft.” Use the email from the existing site.

Verify claims against the supplied materials. Leave unsupported metrics, testimonials, credentials, links and features out of the public interface. Keep phone numbers and any additional personal details out of new page copy unless I ask for them.

## Implementation and verification

Prefer React, Vite, Tailwind CSS v4 and Lucide if dependencies are available. Keep the working static version usable while developing. If dependencies cannot be installed, refine the static implementation and report the limitation. Keep content editable, use semantic HTML, label form controls, show visible keyboard focus and preserve the theme choice where storage is available. Optimize image delivery and add clear page titles and descriptions.

Run the available production build and open the resulting site at mobile, tablet and desktop widths. Check for clipping and horizontal overflow. Verify the home and project pages, keyboard navigation, mobile menu, both themes, reduced-motion behavior, résumé download and contact draft. Check local file references and the browser console. Keep the site local and use only supplied assets for public-facing content unless I authorize more.

Deliver the finished workspace files and a short README with the run and build commands. Report which checks passed and anything you could not verify. Start by inspecting the files, then implement the site and verify it before replying.
