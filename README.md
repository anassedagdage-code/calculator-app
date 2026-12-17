# 🧮 Calculator App

![HTML](https://img.shields.io/badge/HTML5-structure-orange?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-grid%20%2B%20colors-blue?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-logic-yellow?style=for-the-badge&logo=javascript&logoColor=black)

A clean, working calculator web app built with plain **HTML, CSS and JavaScript** — no libraries, no frameworks, and **no `eval()`**. The logic is written by hand with a small state machine, so it is safe and easy to learn from.

## ✨ Features

- ➕ Basic operations: add, subtract, multiply, divide
- 🔗 Chained operations (for example `2 + 3 + 4`)
- 🧹 Clear (`C`) and delete-last-digit (`⌫`) buttons
- 💯 Percent (`%`) and sign toggle (`±`)
- 🛡️ Error handling: dividing by zero shows a friendly `Error`
- 🎯 Floating-point rounding (`0.1 + 0.2` shows `0.3`, not `0.30000000000000004`)
- ⌨️ Full keyboard support: numbers, `+` `-` `*` `/`, `Enter`, `Backspace`, `Escape`
- 🕘 Last calculation shown as history above the display
- 📱 Responsive design that fits phones and desktops

## 🚀 How to run

1. Download or clone this repository.
2. Open `index.html` in your browser.

That is it — no install, no build step.

To publish it free with **GitHub Pages**: push the files to a repository, then go to **Settings → Pages → Deploy from a branch → main**, and your calculator gets a public link.

## 📁 Project structure

| File | Role |
| --- | --- |
| `index.html` | Structure: display + buttons grid |
| `style.css` | Styling: layout, colors, hover effects, responsive rules |
| `script.js` | Logic: state, operations, keyboard, history |

## 🧠 How the logic works

The app keeps three pieces of state — the `current` number being typed, the `previous` number, and the chosen `operator`. A `compute()` function uses a `switch` to apply the operation safely, `updateDisplay()` redraws the screen after every change, and buttons are wired with `data-number` / `data-operator` attributes so adding a button never means rewriting the JavaScript.

## 🎓 Try it yourself

- Add a square-root or power button
- Save the full history list, not just the last line
- Add a light theme toggle
- Turn it into a tip or currency calculator

Built as a beginner-friendly project for learning how HTML, CSS and JavaScript work together. Happy coding! 💻
