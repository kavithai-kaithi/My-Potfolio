# Bala Subbramanian I — Personal Portfolio Website
## Master Plan, Content Specification & Implementation Roadmap

**Document status:** Updated master plan — 29 October 2026  
**Purpose:** Plan and build a distinctive, polished, recruiter-friendly portfolio that presents verified skills, projects, education, hackathons, community involvement, and creative interests.  
**Important rule:** This file is the internal planning/build specification. It is not all intended to appear on the public website. Publish only verified information and links.

---

## 1. Product vision

Create a portfolio that feels like a thoughtfully built digital product rather than a generic template. It should communicate within 30–60 seconds:

1. Who is Bala?
2. What role is he targeting?
3. What can he build?
4. Which projects demonstrate those abilities?
5. What was his personal contribution?
6. How can a recruiter or collaborator contact him?

### Product principles

- **Professional and memorable:** creative + futuristic, but still recruiter-friendly.
- **Evidence-led:** real project screenshots, working demos, repository links, and specific contributions.
- **Honest:** clearly distinguish completed projects, prototypes, in-progress work, and concepts.
- **Readable:** generous spacing, clear typography, visible card boundaries, accessible contrast, and no cramped layouts.
- **Fast and responsive:** support mobile, tablet, laptop, and large screens.
- **Accessible:** keyboard navigation, visible focus states, meaningful alt text, and reduced-motion support.
- **Maintainable:** keep portfolio content separate from UI components so it is easy to update.
- **Privacy-conscious:** show only contact and personal details that Bala explicitly chooses to publish.

### Current confirmed direction

- **Career target:** Full-Stack Developer.
- **Visual direction:** Creative + futuristic, balanced with a professional recruiter experience.
- **Personal interest:** Tamil poetry writing.
- **Project status:** Bala has reported that most projects are completed; each project's status still needs to be confirmed individually.
- **Hackathons:** Bala reports participating in five hackathons and having participation certificates.
- **Organizing:** Bala reports having organized hackathons; event names, roles, and dates need confirmation.
- **Technology community:** Bala reports attending multiple technology podcasts/events; clarify the format and details before publishing.
- **Professional links:** GitHub, LinkedIn, and project URLs will be provided later.

### Draft positioning

**Headline:**  
> Full-Stack Developer | Building useful web experiences with creative thinking

**Introduction:**  
> I’m Bala Subbramanian I, an aspiring Full-Stack Developer interested in building practical, user-focused web applications. I enjoy exploring ideas, turning them into working projects, and learning through hands-on development, hackathons, and technology communities.

This is draft copy, not a verified final bio. Confirm the current skill level and whether “aspiring” accurately describes the desired public positioning before publishing.

---

## 2. Profile details — verify before publishing

| Field | Current draft | Required action |
|---|---|---|
| Preferred public name | Bala Subbramanian I | Confirm exact display name |
| Location | Srivilliputhur, Tamil Nadu, India was previously mentioned | Decide whether to show city, state, India only, or no location |
| Education | B.Tech in Artificial Intelligence and Data Science, Ramco Institute of Technology | Confirm exact degree and college wording |
| Education year | 2025 was previously mentioned | Confirm whether it is the graduation year, expected year, or another date |
| Career target | Full-Stack Developer | Confirm whether the public label should be Full-Stack Developer, Aspiring Full-Stack Developer, or another accurate phrase |
| Current technology stack | Needs an update | Mark each technology as used in a project, learning, or not used yet |
| Projects | Multiple candidates from previous discussions | Verify project status, contribution, technologies, and links individually |
| Hackathons | Five participations reported | Add event names, dates, project/role, and certificate links where available |
| Organizing experience | Reported | Confirm event names, responsibilities, dates, and evidence |
| Technology podcasts/events | Reported | Clarify whether these were attended events, live recordings, guest appearances, or episodes watched/listened to |
| Professional contact | Not yet finalized for this document | Add only contact details explicitly approved for public display |
| Resume | Previously requested; current status unknown | Add a downloadable PDF only after it is accurate and current |
| GitHub / LinkedIn | To be supplied | Verify URLs before publishing |

Never publish unconfirmed details as facts. Do not include private phone numbers, home address, secrets, or other personal information without explicit approval.

---

## 3. Recommended visual identity

### Concept: “Ideas → Code → Impact”

The visual identity should combine engineering, creativity, and a small personal signature inspired by Tamil poetry. It should look polished and original without becoming a gaming dashboard or sacrificing readability.

### Visual system

- **Base theme:** deep charcoal / near-black.
- **Primary accent:** restrained cyan.
- **Secondary accent:** violet, used sparingly for emphasis.
- **Typography:** readable modern sans-serif for body text; expressive but legible display type for headings.
- **Spacing:** generous, consistent spacing scale; content should never touch card borders.
- **Cards:** clearly visible surfaces, balanced padding, consistent corner radius, subtle borders, and restrained shadows.
- **Layout:** strong alignment, clear hierarchy, balanced asymmetry, and useful whitespace.
- **Motion:** short purposeful transitions, subtle reveals, and responsive hover/focus states.
- **Signature detail:** “Ideas → Code → Impact” motif, optionally paired with a short original Tamil poem.
- **Images:** genuine project screenshots, real certificates where appropriate, and authorized assets.
- **Responsive behavior:** layouts must adapt rather than merely shrink.

### Avoid

- Excessive neon, gradients, and glowing effects.
- Tiny text or densely packed cards.
- Huge loading animations or long intro screens.
- Distracting spinning 3D objects or heavy background effects.
- Fake terminal screens and fabricated statistics.
- Skill percentage bars without a defensible measurement.
- Auto-playing sound.
- Decorative effects that obscure projects or navigation.

### Design acceptance criteria

- Body text is comfortable to read on common mobile and desktop widths.
- Sections and cards have clear boundaries and breathing room.
- Primary actions are visually obvious.
- No text overlaps, horizontal overflow, or content clipped by containers.
- Animation does not block interaction and respects reduced-motion settings.
- Both keyboard and touch users can use interactive elements.

---

## 4. Site map and public website structure

Keep the homepage focused. Detailed technical content belongs on project case-study pages rather than being forced into every homepage card.

### 4.1 Home / Hero

**Goal:** Communicate identity, role, and value immediately.

Include:
- Preferred public name.
- Accurate Full-Stack Developer headline.
- Two primary actions: **View Projects** and **Contact Me**.
- Optional **Download Resume** action, only when a current resume exists.
- One concise introduction.
- Verified GitHub and LinkedIn links.
- A tasteful visual: abstract code-to-creation graphic or a profile photo/illustration if chosen.

### 4.2 Featured Projects

Feature the **three strongest verified projects** first. Select based on working demo, implementation quality, personal contribution, technical depth, real user problem, and ability to explain decisions in an interview.

Each card should show:
- Project name and one-line value proposition.
- Status: **Completed**, **In Progress**, **Prototype**, or **Concept**.
- Individual/team project label.
- Bala's specific contribution.
- Technologies actually used.
- One genuine screenshot or short demo preview.
- **Case Study**, **Live Demo**, and **Source Code** links where available.

Do not show all project ideas as equally complete. Other work can appear in a secondary project gallery.

### 4.3 About Me

Keep this concise and human. Cover:
- Confirmed education and learning journey.
- Why web/full-stack development interests him.
- Types of problems he enjoys solving.
- Creative thinking and Tamil poetry, if he wants to share it.
- Current learning focus and opportunity sought.

Avoid generic statements such as “hardworking and passionate” unless supported by a specific example.

### 4.4 Technical Skills

Group skills by area and familiarity:
- **Frontend:** HTML, CSS, JavaScript, React, TypeScript — only if actually used or clearly labelled as learning.
- **Backend:** Node.js/Express, Python/FastAPI or another framework — only if actually used.
- **Database:** PostgreSQL, Supabase or another database — only if actually used.
- **Tools:** Git, GitHub, development tools, deployment, and testing tools actually used.
- **Currently Learning:** technologies being actively learned.

Link important skills to projects that demonstrate them. Do not list a technology just because it is planned.

### 4.5 Project Case Studies

Use dedicated detail pages for major projects. Each case study should explain, where applicable:
1. Problem and intended users.
2. Proposed or implemented solution.
3. Project status.
4. Bala's individual contribution versus the team's work.
5. Actual technology stack.
6. Architecture overview or simple frontend/API/backend/database diagram.
7. Key implementation decisions and why they were made.
8. A challenge and how it was approached.
9. Genuine screenshots, demo, repository, and relevant links.
10. Testing, deployment, limitations, and lessons learned.
11. What could be improved next.

Only include architecture components and features that genuinely exist. Clearly label planned elements.

### 4.6 Hackathons & Tech Community

Use a section title such as **Hackathons & Tech Community**.

For each hackathon, collect:
- Event name and organizer/institution.
- Date or year.
- Project/problem statement, if applicable.
- Role: participant, team member, organizer, or another accurate role.
- Result, if any.
- Certificate or official evidence link, where available.
- One thing built or learned.

Keep participation, awards, and organizing responsibilities distinct. Do not describe participation as winning.

For technology podcasts/events, confirm the format first. If Bala attended a live event or recording, document the event and role. If he simply watched or listened to episodes, a small **Learning & Inspiration** mention may be more accurate than formal event attendance.

### 4.7 Education & Certifications

Include:
- Confirmed college and degree.
- Correct graduation/expected graduation year.
- Earned certificates and relevant workshops.
- Issuing organization and date, where known.
- Certificate link or image if appropriate and safe to publish.

Do not present participation certificates as professional certifications or awards.

### 4.8 Beyond the Code

Show the creative side in a small, intentional section such as **Beyond the Code** or **Words & Ideas**.

Possible content:
- One original Tamil poem or a short sample.
- A short note about writing poetry.
- Optional Tamil/English toggle.
- A visual treatment that fits the rest of the site.

Publish only original writing or content that Bala has permission to share. Do not use copyrighted song lyrics.

### 4.9 Optional Technical Blog / What I Learned

Add this only if there is genuine content to publish. Possible articles:
- A problem solved while building a project.
- A technical decision and its trade-offs.
- A useful lesson from a hackathon.
- A short tutorial based on something actually tested.

Each article should have a clear title, readable layout, publication date if accurate, and relevant code/images where useful. Do not add an empty blog section merely for decoration.

### 4.10 Resume & Contact

Include:
- Current downloadable resume PDF, if available.
- Public professional email, only if approved.
- Verified GitHub and LinkedIn links.
- Optional contact form.
- An accurate availability statement, such as being open to internships or entry-level roles, only if true.

If a contact form is implemented, validate input, handle success/error states, add spam protection, and avoid exposing private keys in frontend code.

### 4.11 Footer

Include:
- Preferred public name.
- Relevant professional links.
- Current copyright year.
- Back-to-top link.
- Keep it simple and uncluttered.

### Suggested navigation

**Home · Projects · About · Skills · Journey · Contact**

Use clear labels. Avoid overcrowding the navbar with every page.

---

## 5. Project inventory — candidates to validate

These projects came from previous discussions. They are candidates, not automatic claims of completed work. Confirm status, actual stack, individual contribution, and public links before publishing.

### Project A — AI College Finder

**Known concept:** A website for students searching for colleges. Discussed features include sign-up/login, student profiles, saved information/activity, college dataset search, college details and locations, Google Maps display, and an admin panel. PostgreSQL and Supabase were considered. A Tamil Nadu engineering-college dataset with corrected coordinates, landmarks, Google Place IDs, and Maps URLs was also discussed.

**Case-study possibilities, if implemented:**
- Student problem and target users.
- College discovery and search flow.
- Location-data validation and map experience.
- Authentication and data handling.
- Architecture and personal contribution.
- Screenshots, demo, repository, and limitations.

**Verify:** which features currently work; whether the database is PostgreSQL directly or Supabase/PostgreSQL; whether location data has been checked; and what Bala personally implemented.

### Project B — Faculty Resource Sharing & Intelligent Recommendation Platform

**Known concept:** A platform for sharing teaching resources across faculty/department boundaries. Discussed MVP features included uploads, categories, tags, search, ratings/comments, and intelligent recommendations. Technologies discussed included PostgreSQL with vector search, FastAPI, Next.js, PyMuPDF, and pre-trained embeddings.

**Verify:** final implementation, actual stack, recommendation/search features that work, team members, Bala's contribution, and any real demo/results.

### Project C — Interactive 3D Ocean Data Visualization

**Known concept:** A web-based interactive 3D platform integrating numerical ocean-model outputs with in-situ observations. The problem context includes ocean variables such as temperature, salinity, currents, and other scientific fields.

**Verify:** exact title; real data files/formats used; visualization libraries; current interactive features; project stage; individual contribution; screenshots/demo; and any performance or scientific validation claims.

### Project D — Website Knowledge Chatbot

**Known concept:** A chatbot-style interface discussed with React/Vite, light/dark themes, animated chat, response effects, Markdown rendering, and UI libraries.

**Verify:** whether it is a prototype or complete application, what the chatbot connects to, whether it uses a backend/API, and which features actually work.

### Project E — THAIYAL Tailoring Learning Website

**Known concept:** A beginner-friendly tailoring-learning experience for Tamil- and English-speaking users, with AI-assisted animated demonstrations and written guidance. React/Next.js, backend services, Supabase/PostgreSQL, and deployment options were discussed.

**Verify:** whether it is a concept, prototype, or working project; which features function; and which technologies were actually used. Do not claim AI demonstrations are implemented unless they work.

### Project F — Gemini-Powered Events App

**Known concept:** An events application idea involving Gemini API, optional Maps integration, Supabase, deployment, OTP-based sign-up, and worldwide event discovery.

**Verify:** which API, authentication, maps, and database integrations actually work; project status; and source/demo links. Never publish API keys or secrets.

### Project G — Srinivasa Textile Website

**Known concept:** A textile website concept with light/dark visual options, product categories, Tamil saree names, and a shop location around Sundarapandiyam near Watrap.

**Verify:** whether it was built or deployed, what functionality exists, whether business permission has been obtained, and whether all content/images are authorized for publication.

### Project selection rule

Feature the three strongest projects on the homepage. Place other completed work in a secondary gallery. Put unfinished concepts under a clearly labelled **Experiments / In Progress** category.

Do not invent project names, metrics, user counts, results, technologies, or personal contributions.

---

## 6. Recommended implementation architecture

### Phase 1 — Build a polished portfolio without unnecessary backend complexity

Recommended starting stack:
- **Frontend:** React + Vite.
- **Language:** JavaScript initially if that is more comfortable; TypeScript is a good option when ready.
- **Styling:** CSS Modules or a well-organized CSS system.
- **Icons:** Lucide React or another consistent icon library.
- **Animation:** CSS transitions first; add a motion library only where it improves the experience.
- **Content:** local structured data files for projects, skills, and achievements.
- **Version control:** Git + GitHub.
- **Hosting:** a suitable static frontend host with HTTPS, such as Vercel or Netlify.

A static portfolio with fixed profile/project content does not need a database simply to display the website.

### Optional backend

Only add a backend for a specific requirement, such as a protected content-management dashboard or secure message handling.

Choose one backend if needed:
- **Python + FastAPI:** suitable if Python integrations or AI-related functionality are genuinely required.
- **Node.js + Express:** suitable if a JavaScript-based API is preferred.

Use PostgreSQL or Supabase only when persistent data is required. Do not add both Python and Node.js services without a clear reason. Never expose database credentials, private tokens, or API keys in browser-side code.

### Optional contact form

If a form is needed:
1. Decide where messages should be delivered.
2. Use a secure form service or server-side endpoint.
3. Validate input on the server.
4. Add spam protection and useful success/error feedback.
5. Avoid storing personal data without a clear need and appropriate protections.

### Suggested future architecture

```text
Visitor's browser
        |
        v
React portfolio (responsive UI)
        |
        +---- Static profile/project content
        |
        +---- Optional secure contact endpoint
                       |
                       v
                Email delivery provider

Optional protected content management:
Admin UI -> Backend API -> PostgreSQL
```

This is a future option, not a requirement for version one.

### Suggested folder structure

```text
bala-portfolio/
├── public/
│   ├── favicon.svg
│   ├── images/
│   ├── projects/
│   └── resume.pdf
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── Button/
│   │   ├── ProjectCard/
│   │   ├── SectionHeading/
│   │   └── Footer/
│   ├── sections/
│   │   ├── Hero/
│   │   ├── About/
│   │   ├── Projects/
│   │   ├── Skills/
│   │   ├── Journey/
│   │   ├── Achievements/
│   │   ├── BeyondCode/
│   │   └── Contact/
│   ├── pages/
│   │   └── ProjectCaseStudy/
│   ├── data/
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── achievements.js
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── tests/
├── README.md
├── .gitignore
├── package.json
└── vite.config.js
```

Adapt file extensions if using TypeScript. Keep content separate from reusable UI components.

---

## 7. Interaction and user experience requirements

Choose features that improve navigation, project understanding, or accessibility.

### Recommended features

- Responsive navigation with a clear active section.
- Smooth anchor navigation that does not hide headings behind a fixed navbar.
- Visible keyboard focus indicators.
- Project filters such as **All / Web / AI / Data Visualization**, only if enough projects justify them.
- Dedicated project case-study pages.
- Small hover/focus interactions that also work on touch devices.
- Optional Tamil/English toggle for selected content.
- Resume download, if the resume is ready.
- Contact form validation and feedback, if a form is included.
- Reduced-motion support.
- Clear loading, empty, and error states wherever data is loaded dynamically.
- Useful 404/not-found page if there are separate project routes.

### Avoid or treat as optional

- Custom cursor effects.
- Heavy 3D scenes.
- Sound effects.
- Long intro animations.
- Automatic carousels that move too quickly.
- Filters that do not have enough content to be useful.
- Login/admin functionality without a genuine need.

### Layout and readability rules

- Use a consistent spacing scale and generous card padding.
- Keep text away from container borders.
- Use readable font sizes and line heights.
- Give headings, body copy, tags, and actions clear hierarchy.
- Align cards and controls consistently.
- Avoid overly narrow text columns and extremely wide paragraphs.
- On mobile, stack complex layouts logically and preserve useful touch targets.
- Ensure all buttons and links have descriptive labels.

---

## 8. Recruiter-readiness checklist

### Content and credibility

- [ ] Target role is clear on the first screen.
- [ ] About section is concise and specific.
- [ ] Three strongest verified projects appear first.
- [ ] Each featured project explains Bala's own contribution.
- [ ] Project statuses are accurate.
- [ ] Genuine screenshots and working links are included where possible.
- [ ] Skills are accurate and demonstrated by examples.
- [ ] Education wording and dates are confirmed.
- [ ] Hackathon participation, organizing work, awards, and certificates are described accurately.
- [ ] No invented metrics, fake testimonials, or fabricated employment experience.
- [ ] Resume matches the website.
- [ ] Contact and social links work.
- [ ] Private information is not published accidentally.

### Design and accessibility

- [ ] Looks polished at 360px mobile width and common desktop widths.
- [ ] Text contrast is readable.
- [ ] Cards have sufficient padding and clear boundaries.
- [ ] Keyboard navigation and visible focus indicators work.
- [ ] Images have useful alt text.
- [ ] Motion respects reduced-motion settings.
- [ ] Buttons and links have clear labels.
- [ ] No broken links, clipped text, horizontal overflow, or overlapping elements.
- [ ] Forms, if any, show clear validation and feedback.

### Engineering and security

- [ ] Production build completes without errors.
- [ ] No API keys, passwords, tokens, or private configuration are committed.
- [ ] `.gitignore` is configured before the first public push.
- [ ] Contact form validates input and handles failures.
- [ ] External links use safe behavior.
- [ ] HTTPS is enabled on the deployed site.
- [ ] Page title, description, favicon, and social preview metadata are set.
- [ ] Sitemap and robots settings are appropriate if public indexing is desired.
- [ ] Important interactions have tests.
- [ ] Images are optimized and unnecessary dependencies removed.

### Performance and search visibility

- [ ] Page loads quickly on a typical mobile connection.
- [ ] Large images are compressed and sized appropriately.
- [ ] Semantic HTML and heading order are used.
- [ ] Each project has a useful title and description.
- [ ] Social sharing preview looks correct.
- [ ] Run Lighthouse or an equivalent audit before launch and fix meaningful issues.

---

## 9. Step-by-step implementation roadmap

### Phase 1 — Verify profile and project information

1. Confirm preferred display name, education, degree wording, and graduation year.
2. Confirm current technology stack and learning status.
3. Choose three strongest projects for the homepage.
4. Confirm the status and individual contribution for every project.
5. Gather screenshots, GitHub repositories, live demos, certificates, and resume.
6. List the five hackathons and verify organizing experience.
7. Clarify technology podcast/event details.
8. Choose which personal details and links can be public.

**Deliverable:** verified portfolio content.

### Phase 2 — Finalize information architecture and visual design

1. Confirm site map and navigation.
2. Choose the dark charcoal/cyan/violet palette or a similarly restrained alternative.
3. Define typography, spacing, cards, buttons, and image treatment.
4. Design desktop and mobile layouts.
5. Create the homepage and a reusable project case-study layout.
6. Review content hierarchy and readability before adding detailed motion.

**Deliverable:** approved design plan or mockup.

### Phase 3 — Build the React foundation

1. Create the React + Vite project.
2. Set up reusable components and folders.
3. Define typography, spacing, colors, and responsive breakpoints.
4. Build navigation, hero, projects, about, skills, journey, creative section, contact, and footer.
5. Store project and skill content in data files.
6. Add responsive layouts and accessibility states.

**Deliverable:** complete responsive first version.

### Phase 4 — Add project case studies

1. Select three featured projects.
2. Document problem, role, solution, technologies, decisions, challenges, and outcome.
3. Add genuine screenshots and links.
4. Include architecture diagrams only where they accurately represent the implementation.
5. Label limitations and unfinished features.
6. Check that every case study can be explained confidently in an interview.

**Deliverable:** evidence-based project portfolio.

### Phase 5 — Add optional enhancements

Add only when there is real content or a clear user benefit:
- Project filters.
- Technical blog.
- Tamil/English content toggle.
- Contact form.
- Backend or database for a verified requirement.
- Protected content-management interface.

**Deliverable:** useful enhancements without unnecessary complexity.

### Phase 6 — Quality checks

1. Test phone, tablet, laptop, and desktop sizes.
2. Test keyboard navigation and reduced motion.
3. Check all social, resume, repository, demo, and contact links.
4. Run a production build and automated tests.
5. Run performance and accessibility audits.
6. Check metadata and social sharing previews.
7. Remove placeholders and misleading unfinished content.

**Deliverable:** release candidate.

### Phase 7 — Publish and maintain

1. Push the cleaned project to GitHub.
2. Deploy the frontend to the selected host.
3. Configure a custom domain if available.
4. Verify HTTPS and the production URL.
5. Add the portfolio URL to the resume and professional profiles.
6. Update project status and links as work improves.
7. Review the portfolio every few months and after major projects.

**Deliverable:** public portfolio ready to share.

---

## 10. Repository and README quality

If the portfolio repository is public, its README should include:
- Project overview.
- Screenshots.
- Live website URL.
- Technologies actually used.
- Setup instructions.
- Build and test commands.
- Environment variable names, if any, but never secret values.
- Accessibility/performance notes where useful.
- License and asset attribution.

Use meaningful commit messages. Do not upload `.env` files, API keys, private certificates, or personal data.

---

## 11. Content and privacy rules

- Be confident, but do not exaggerate.
- Say **built** only for implemented features; use **designed**, **prototyped**, **in progress**, or **planned** when accurate.
- For team projects, separate Bala's contribution from the team's contribution.
- Do not invent performance improvements, user counts, awards, or results.
- Do not publish a phone number, home address, or private details unless explicitly approved.
- Use only photos, logos, fonts, and images that are authorized for publication.
- Do not expose API keys, credentials, private tokens, or database secrets.
- Do not collect or store visitor data without a clear need and appropriate protections.
- Keep the portfolio focused on evidence of ability, not decoration alone.

---

## 12. Information questionnaire — fill in what is known

It is fine to write **Not sure yet** or leave an item blank. Do not guess.

### A. Identity and career goal

1. Preferred public name:
2. Exact degree and branch:
3. College name:
4. Current year / graduation year:
5. Main target: Full-Stack Developer / another role:
6. Opportunity level: internship / fresher / freelance / other:
7. Location visibility: city/state / India only / no location:
8. One-sentence career goal:

### B. Technology stack

For each item, mark **Used in a project / Learning / Not used yet** and add a project example if possible.

9. HTML:
10. CSS:
11. JavaScript:
12. React:
13. TypeScript:
14. Node.js / Express:
15. Python / FastAPI / Django:
16. PostgreSQL:
17. Supabase:
18. Git / GitHub:
19. APIs / authentication:
20. Deployment:
21. Testing tools:
22. Other technologies actually used:
23. Current learning focus:

### C. Projects

For each project, provide:
- Exact project name.
- Completed / in progress / prototype / concept.
- Individual / team.
- Bala's specific contribution.
- Technologies actually used.
- Working features.
- Biggest challenge or lesson.
- GitHub link.
- Live demo link.
- Screenshots available? Yes / no.

Candidate projects:
24. AI College Finder.
25. Faculty Resource Sharing & Intelligent Recommendation Platform.
26. Interactive 3D Ocean Data Visualization.
27. Website Knowledge Chatbot.
28. THAIYAL tailoring learning website.
29. Gemini-powered events app.
30. Srinivasa Textile website.
31. Other project(s):

### D. Hackathons and organizing experience

For each of the five hackathons:
- Event name and organizer.
- Year/date.
- Project/problem statement, if applicable.
- Role.
- Result, if any.
- Certificate/evidence link.
- What was built or learned.

32. Hackathon 1:
33. Hackathon 2:
34. Hackathon 3:
35. Hackathon 4:
36. Hackathon 5:

37. Organizing event name(s), date(s), and actual responsibilities:
38. Evidence/link for organizing experience, if available:

### E. Technology community

39. Podcast/event names or links:
40. Format: attended event / live recording / guest appearance / episode watched or listened to / other:
41. Date or year and what was meaningful:

### F. Education and achievements

42. Other earned certificates:
43. Awards or placement results, if any:
44. Workshops, internships, presentations, open-source contributions, or academic achievements:
45. Current resume status: ready / needs update / not prepared:

### G. Personal story

46. Why did I choose AI & Data Science / web development?
47. What kinds of websites or problems do I enjoy building?
48. Tamil poetry: publish an original poem / mention the hobby only / neither:
49. Three words that should describe the portfolio:

### H. Design preference

50. Theme: dark / light / both:
51. Preferred colors or changes to charcoal/cyan/violet:
52. Profile photo / illustration / no portrait:
53. Any portfolio design reference link or screenshot:
54. Preferred balance: more creative / more minimal / current creative-futuristic blend:

### I. Contact and practical constraints

55. Public professional email, if approved:
56. GitHub profile URL:
57. LinkedIn URL:
58. Other public professional links:
59. Resume file available?
60. Contact form needed, or email/social links only?
61. Is the portfolio for job applications, college submission, or both?
62. Domain name available?
63. Is there a specific feature that truly needs a login/database/admin dashboard?
64. Deadline, if any:

---

## 13. Final completion criteria

The portfolio is ready to publish when:

- Profile and education details are verified.
- Three strong projects are presented with accurate status and personal contribution.
- Project links and contact links work.
- Hackathon and community experiences are represented honestly.
- The site is responsive, readable, accessible, and visually consistent.
- No placeholders, fabricated claims, or private secrets remain.
- The production build and key interactions work.
- The resume and website agree on important details.
- The deployed site uses HTTPS and has appropriate metadata.

**Success criteria:** the finished portfolio is authentic, distinctive, easy to navigate, responsive, technically sound, and gives recruiters clear evidence—not just claims—of what Bala can contribute.

---

## 14. Immediate next actions

1. Confirm the education details and current technology stack.
2. Provide the five hackathon names and verify the organizing experience.
3. Choose the three projects that best demonstrate full-stack ability.
4. Share available screenshots, GitHub links, live demos, certificates, and the current resume.
5. Finalize the design and public content using only confirmed facts.
6. Build the first version in React; add a backend/database only if a verified requirement needs one.
