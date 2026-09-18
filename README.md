# Laugh Lab — Random Joke Generator

A responsive random joke generator powered by the public [JokeAPI](https://jokeapi.dev/). It supports both one-liner and two-part jokes, copy-to-clipboard, loading states, and a friendly network-error state.

## Run locally

No build step is needed. Open `index.html` in a browser, or serve the folder with any static server:

```bash
npx serve .
```

The app requests safe jokes from `https://v2.jokeapi.dev/joke/Any` when **Tell me a joke** is clicked.

## Files

- `index.html` — accessible page structure and app markup
- `styles.css` — responsive visual design
- `script.js` — API request, rendering, loading, errors, and clipboard behavior
