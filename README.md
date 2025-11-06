# Note App

A minimal, responsive note-taking web app built with React and Vite. Add short notes with a title and details, view them in a sticky-note layout, and delete notes when you’re done.

## Features

- Add a note with a title and details
- See recently added notes in a grid layout
- Delete any note
- Responsive UI with a sticky-note look and feel

## Tech Stack

- React 19 (functional components, hooks)
- Vite 7 (fast dev/build tooling)
- ESLint (recommended rules, React hooks)
- Icons: `lucide-react`
- Styling: utility classes (tailwind-compatible classnames) and custom styles

## Preview

Add your screenshot here (replace the path once you add the image file to the repo):

![App preview](./src/assets/image.png)

## Getting Started

### Option A — Clone from Git (replace with your repo URL later)

```bash
git clone https://github.com/your-username/your-repo-name.git
cd note-app
yarn
yarn dev
```

### Option B — Existing local folder

1. Install dependencies:
   ```bash
   yarn
   ```
2. Start the dev server:
   ```bash
   yarn dev
   ```
3. Open in your browser:
   ```
   http://localhost:5173
   ```

## Scripts

- `yarn dev` – start the Vite development server
- `yarn build` – create a production build
- `yarn preview` – preview the production build locally
- `yarn lint` – run ESLint

## Project Structure

```
note-app/
├─ public/
│  └─ vite.svg
├─ src/
│  ├─ components/
│  │  ├─ AddNewNote.jsx      # Form to add a new note
│  │  ├─ RecentNotes.jsx     # Grid/list of notes
│  │  ├─ Note.jsx            # Single note card with delete
│  │  └─ NoteText.jsx        # Title and details rendering
│  ├─ assets/
│  │  └─ react.svg
│  ├─ App.jsx                # App shell and state management
│  ├─ index.css              # Global styles
│  └─ main.jsx               # Entry point
├─ index.html
├─ package.json
└─ vite.config.js
```

## How It Works

- `App.jsx` holds the notes state: `task` (an array of `{ title, details }`).
- `AddNewNote.jsx` collects input and pushes a new note to `task` on submit.
- `RecentNotes.jsx` renders the list of notes by mapping over `task`.
- `Note.jsx` displays a single note and exposes a delete button to remove it.
- `NoteText.jsx` renders the note title and details.

Notes are currently stored in memory (they reset on refresh). See “Roadmap” for persistence options.

## Roadmap / Future Improvements

- Persist notes to `localStorage`
- Edit existing notes
- Search and filter notes
- Tagging and color-coding
- Accessibility improvements (focus states, ARIA labels)

## Requirements

- Node.js 18+
- Yarn (Classic or Berry)

## License

This project is for learning/demo purposes. Use and adapt as needed.

## Author

### Anusruta Dutta
Software Engineer | FullStack Developer | Java | Spring | React

- Email: <anusruta.dutta@gmail.com>
- LinkedIn: [anusruta-dutta](https://www.linkedin.com/in/anusruta-dutta/)
- LeetCode: [anusruta_dutta](https://leetcode.com/u/anusruta_dutta/)
- GitHub: [AnusrutaD](https://github.com/AnusrutaD)
