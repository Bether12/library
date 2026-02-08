# Library - Book Tracker

A simple web application to manage your personal book collection. Add books, mark them as read/unread, remove them, and keep notes. Built as part of **The Odin Project** Full Stack JavaScript path – [Library assignment](https://www.theodinproject.com/paths/full-stack-javascript/courses/javascript/lessons/library).

## Main Features

- Add new books via a modal form (title, author, pages, read status, notes).
- Display collection as responsive cards.
- Toggle read/unread status for any book.
- Remove books from the library.
- Clean, responsive interface using Flexbox.
- Safe DOM manipulation (no `innerHTML` with user input).
- Unique book IDs using `crypto.randomUUID()`.
- Basic HTML5 form validation.

## Tech Stack

- **HTML5** + **CSS3** (Flexbox layout, custom fonts).
- **JavaScript (ES6+)**:
  - DOM manipulation & events (event delegation).
  - Object-oriented programming with prototypes.
  - Browser APIs (`crypto.randomUUID`).
  - Native form validation & submit handling.
- **Git** for version control.

## Live Demo

Try it live here:  
🔗 **[https://bether12.github.io/library/](https://bether12.github.io/library/)**

## Running Locally

1. Clone the repository:

   ```bash
    git clone https://github.com/Bether12/library.git
   ```

## Project Structure

```bash
library/
├── index.html          # Main structure + modal dialog
├── styles.css          
├── script.js           # Core logic
├── assets/
│   └── fonts/          # Roboto (woff & woff2 formats)
└── README.md
```

## Key Learnings & Design Decisions

- **Security first:** Only `createElement` + `textContent` to prevent XSS.
- **Single source of truth:** `library[]` array drives all rendering.
- **Full re-render approach:** `showLibrary()` clears and rebuilds DOM (simple & predictable for small scale).
- **Prototypes:** `toggleRead()` method attached to `Book.prototype`.
- **Event delegation:** Single listener on `.shelf` for dynamic buttons.
- **Unique IDs:** `crypto.randomUUID()` instead of incremental counters.
