# JS Basic

JavaScript fundamentals practice from the Qeema internship: a solved exercise sheet plus a small themed calculator app.

## What's in here

### `js-sheet.js` — practice sheet

A set of solved JavaScript exercises organized by topic:

- **Variables & operators** — sum two numbers, check even/odd
- **Strings** — concatenation, reversing, counting characters, palindrome check, capitalizing words
- **Arrays** — loops, `.reduce()`, `.map()`, `.filter()`, combining `.filter()`/`.map()`, finding a max without `Math.max()`, `.find()`, removing duplicates
- **Objects** — `Object.keys()` / `Object.values()`, summing a `price` field across a list with `.reduce()`
- **Functions & logic** — factorial, prime number check

Each function is standalone and exported via `module.exports`. Run the file directly to see every solution self-tested:

```bash
node js-sheet.js
```

### `Calculator code/` — themed web calculator

A functioning calculator app built with vanilla JavaScript:

- Standard operations (add, subtract, multiply, divide) with expression parsing and formatting (e.g. thousands separators)
- Full keyboard support (digits, operators, `.`, `Backspace`, `Escape`, `Enter`)
- Three switchable color themes
- Error handling for invalid expressions

```
Calculator code/
├── calculator.html   # Markup
├── calc.js           # Calculator logic and theme switching
└── style.css         # Styling for all three themes
```

Open `Calculator code/calculator.html` in a browser to use it. Screenshots of the finished app (`Web Calculator.jpg`, `Mobile Calculator.jpg`) are included at the top level of this folder.

## Skills practiced

Core JS syntax and array/object methods, DOM manipulation, event listeners (click + keyboard), and simple state management in vanilla JS.
