# React IA Test

A small React application that demonstrates state updates with `useState`.

## Features

- Starts the counter at `100`.
- Adds `5` each time the **Sumar 5** button is clicked.
- Centers the current value on the screen.
- Uses a vertical red-to-light-yellow background.
- Displays the counter in bold yellow text at `40px`.
- Styles the button with a light-blue background, purple text, rounded corners,
  and increased padding.
- Includes automated tests for the initial value, button accessibility, and
  repeated increments.

## Dependencies

### Runtime

- React `^19.3.1`
- React DOM `^19.3.1`

### Development

- Vite `^8.4.0`
- `@vitejs/plugin-react` `^6.3.0`
- Vitest `^5.1.2`
- jsdom `^31.2.0`
- Testing Library (`react`, `user-event`, and `jest-dom`)
- Oxlint `^1.94.0`

## Installation

Requirements:

- Node.js 20 or newer
- npm

```bash
npm install
npm run dev
```

Open the local URL printed by Vite to view the application.

## Available Commands

```bash
npm run dev     # Start the development server
npm test        # Run the test suite
npm run lint    # Run lint checks
npm run build   # Create a production build
npm run preview # Preview the production build
```
