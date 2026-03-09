# Welcome to DevTool.js

## Project Info

GitHub URL: https://github.com/Uditthkaur/DevTool.js

DevTool.js is a lightweight developer tool plugin that allows you to inspect webpage elements in real-time. Hover over elements to see tag, classes, dimensions, styles, events, and more in a floating overlay.

---

## Prerequisites

- Node.js (v18+ recommended)
- npm (comes with Node.js)
- Git (optional)

Check installation:

node -v
npm -v
git --version

---

## Setup & Installation

1. Clone the repository

git clone https://github.com/Uditthkaur/DevTool.js.git

2. Navigate to the project folder

cd dev-inspect-overlay

3. Install dependencies

npm install

4. Start the development server

npm run dev

- Opens a live preview (Vite server)  
- Hover over elements to see the DevTool overlay in action

---

## How to Use DevTool.js

### 1. Install via npm (recommended)

npm install devtool-js

### 2. Import and start DevTool.js in your project

import DevLens from "devtool-js"

DevLens.start({
  highlightColor: "#00ffcc",    // optional: customize border color
  overlayPosition: "cursor"     // optional: 'cursor' or 'top-right'
})

- This will activate the DevTool overlay on your project
- You can configure the highlightColor and overlayPosition options

---

### 3. Using direct script (plain JS / HTML)

Include the dist JS file:

<script type="module" src="dist/index.js"></script>
<script type="module">
  import DevLens from './dist/index.js'
  DevLens.start()
</script>

---

## Configuration Options

Option             | Default       | Description
-------------------|---------------|-------------
highlightColor      | #00ffcc       | Border color for hovered element
overlayPosition     | cursor        | Overlay position: cursor or top-right

---

## Recommended React + TypeScript Example

App.tsx:

import React, { useEffect } from "react"
import DevLens from "devtool-js"

function App() {
  useEffect(() => {
    DevLens.start({
      highlightColor: "#ff00aa",
      overlayPosition: "cursor"
    })
  }, [])

  return (
    <div>
      <h1>Hello DevTool.js 🚀</h1>
      <button>Hover me</button>
      <p>Try hovering over elements to see overlay info panel.</p>
    </div>
  )
}

export default App

> Always use useEffect to ensure overlay activates after DOM is ready

---

## Deployment

- Build production-ready JS:

npm run build

- Use the dist folder in your project or host online

---

## Contribution

- Feel free to fork, star, and submit pull requests  
- Report issues or suggest features via GitHub Issues  

---

## Tips

- Works on React, TypeScript, or plain HTML/JS projects  
- Customize highlightColor for better visibility  
- Overlay does not interfere with normal page functionality  

---

Enjoy DevTool.js — Inspect your DOM like a pro!