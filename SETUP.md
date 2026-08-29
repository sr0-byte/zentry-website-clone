#setup
## install vite
```bash
npm install vite@latest ./
```

## Run project 
```bash
npm install
npm run dev
npm run dev -- --host `for host using wifi`
```

## Install Tailwind
```bash
npm uninstall tailwindcss postcss autoprefixer
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```
## helpers
```text 
Shortcuts
  press r + enter to restart the server
  press u + enter to show server url
  press o + enter to open in browser
  press c + enter to clear console
  press q + enter to quit
```

# create essential files   
### Paste the following inside your postcss.config.js  
```text
 rootfolder/postcss.config.js
```

```js 
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```
### Paste the following inside your tailwind.config.js 
```text
 rootfolder/tailwind.config.js
```
```js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```
### Paste the following inside your src/index.css
```css
/* ./src/assets/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;
```


# Configure Tailwind CSS for Project
### use the content inside `tailwind.config.js`


# Use React Icons
#### use ready made icons component: `npm install react-icons --save `


# Use GSAP for Animation
#### `npm install @gsap/react gsap` to install gsap library
```jsx
    useGSAP(()=>{

    },{dependencies:[statevar],revertOnUpdate:true})// reverse to start 
```

# Making own Clip-Path
#### use site CSS_CLIP_PATH `bennettfeely.com/clippy/`


# React-use Library 
#### for finding user mouse positions
 `npm i react-use` to download the library
 ``` js
 import { useWindowScroll } from 'react-use' 
 ```

 # react-Routing


## 🔍 What React Router Is
React Router is a **routing library for React** that lets  build **single‑page applications (SPAs)** with multiple “pages.”

- In a normal website, clicking a link reloads the whole page.
- In a React app, React Router intercepts navigation and swaps components **without reloading**.
- This makes the app feel faster and smoother.

## install react-Route : version- **react-router-dom@7.18.3**
```bash
    npm install react-router-dom
```

## App Structure
```js

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Story from "./pages/Story";
import Contact from "./pages/Contact";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />          {/* Default route */}
        <Route path="/story" element={<Story />} />    {/* Story page */}
        <Route path="/contact" element={<Contact />} />{/* Contact page */}
      </Routes>
    </Router>
  );
}

export default App;
```
*** for this site Routing not needed***