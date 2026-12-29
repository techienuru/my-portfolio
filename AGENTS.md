# Project Instructions

## Project scope

- Build the public portfolio described in `implementation-plan.md`.
- When it conflicts with `PROJECT-SCOPE.md`, follow `implementation-plan.md` for version 1.
- The private dashboard, real automation webhook, and Firestore migration are later work. Do not add them to version 1.
- The stack is React with Vite, JavaScript, Tailwind CSS, shadcn/ui, React Router, Framer Motion, and Lucide icons. Keep portfolio content in local data files for version 1.

## Content and assets

- Use `resources/ABOUT-ME.md` as the source for Nurudeen's biography, work history, projects, social links, and contact details.
- Use the supplied files under `resources/profile-photo.jpeg`, `resources/cv/`, and `resources/project-screenshots/` where appropriate. Use a consistent fallback image for projects without a screenshot.
- Keep claims and metrics faithful to the supplied content. Nurudeen co-engineered ProjectHub.ng and built its AI-powered project-topic generator. Do not claim he built the entire platform.
- Use the supplied social links. Convert the WhatsApp number to a clickable WhatsApp chat link when implementing it.

## Version 1 behavior

- The Frontend and Automation Hire Me modes change the hero, About copy, featured projects, and highlighted skills. Remember the selected mode in local storage.
- The light/dark theme also remembers the visitor's choice in local storage.
- Build the contact form with clear validation and status messages. Web3Forms is the selected service, but leave it unconnected until its setup is provided.
- Project case studies use routes and content from the local portfolio data.

## Design and accessibility

- Make each page work on mobile, tablet, and desktop.
- Create an original portfolio look using deep teal, pale neutral surfaces, and a restrained bright green accent. Do not use MongoDB branding or reproduce its pages closely.
- Keep text readable, provide labels and visible keyboard focus, use semantic HTML, and respect reduced-motion preferences.

## Working in this repository

- The repository may still be at the planning stage. Check the current files and package scripts before assuming app structure or run commands.
- Keep edits focused on the requested phase. Do not add dashboard, authentication, analytics, or backend features unless the plan is updated to include them.
- Do not put credentials or private keys in tracked files. Do not report a command as successful unless it was actually run and completed.
- After implementing changes, finish with a concise bullet list of what changed.

## Commit messages

- Use Conventional Commit format for the subject: `type(scope): short summary`.
- Put a blank line after the subject, then list the main changes as short bullets.
- Example:

  ```text
  docs(portfolio): update project details

  - Credit the AI topic generator work
  - Clarify the featured projects
  ```
