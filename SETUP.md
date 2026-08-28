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
 ```;