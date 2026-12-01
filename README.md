# Student Dashboard – React Router & Context API

A simple student dashboard application developed using React, React Router, and Context API as part of my university practical studies.

This project demonstrates client-side navigation, state management, and dynamic theme switching using React Hooks.

## Features

- Home, Profile, and Settings pages
- Programmatic navigation using `useNavigate()`
- Client-side routing without page reloads
- Light and Dark Mode switching
- Shared state management using React Context API
- Dynamic background and text colors
- Reusable functional components

## Technologies Used

- React.js
- JavaScript (ES6+)
- React Router DOM
- React Context API
- React Hooks
- Vite
- HTML and CSS

## React Hooks Used

| Hook | Purpose |
|---|---|
| `useState()` | Managing the current theme state |
| `useNavigate()` | Navigation between pages |
| `useContext()` | Accessing shared context data |

## Project Structure

```text
src/
├── Home.jsx
├── Profile.jsx
├── Settings.jsx
├── TheameContext.jsx
├── TheameComponent.jsx
├── Theme.jsx
├── App.jsx
└── main.jsx
```

## Application Routes

| Route | Description |
|---|---|
| `/` | Home Page |
| `/profile` | Profile Page |
| `/settings` | Settings Page |
| `/theme` | Light/Dark Theme Switcher |

## Getting Started

Install the project dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application using the localhost URL provided in the terminal.

## Learning Outcomes

- Understanding React Router and client-side routing
- Implementing programmatic navigation using `useNavigate()`
- Creating and managing React Context
- Sharing data between components without prop drilling
- Managing application state using `useState()`
- Accessing context values using `useContext()`
- Implementing dynamic theme switching
- Organizing reusable React functional components

## Academic Information

- **Module:** SWT 22022 – Practical for Internet Application Development
- **Lab Sheet:** 06
- **Department:** Information and Communication Technology
- **Faculty:** Faculty of Technology
- **University:** South Eastern University of Sri Lanka

## Project Status

Completed

- [x] React Router configuration
- [x] Student Dashboard navigation
- [x] Programmatic navigation using useNavigate
- [x] React Context implementation
- [x] Light/Dark Theme Switcher

---

Developed as part of my university practical studies and continuous learning journey in web development.