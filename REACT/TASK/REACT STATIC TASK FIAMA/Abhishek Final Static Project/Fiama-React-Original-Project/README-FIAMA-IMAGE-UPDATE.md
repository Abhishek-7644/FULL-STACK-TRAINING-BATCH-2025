# Fiama React Project – Image & CSS Update

This revision preserves the original `fiama-project-audit(1).zip` React/Vite project structure and its existing page components. It does **not** replace the project with a simplified new storefront.

## Start the project
1. Extract the ZIP.
2. Open the extracted `Fiama-React-Original-Project` folder in VS Code.
3. Open a terminal in the folder containing `package.json`.
4. Run:

```bash
npm install
npm run dev
```

## What was updated
- Preserved the existing React/Vite project, page components, React Router routes, React Bootstrap components, Context API, Toastify and Swiper usage.
- Added all 19 supplied images under `public/assets/img/user-pack/`.
- Replaced the grey image placeholders across Home styles 1–4, About, Portfolio, Blog, History and Product Details with the supplied photographs.
- Product cards now use supplied images instead of the grey product placeholder files.
- Updated the navigation dropdowns: Home Style 1–4; Pages; Shop; News; Contact.
- Added Shop Details and News route aliases while keeping the original route names.
- Added external CSS in `public/assets/css/custom.css` and linked it from `index.html`. Original Fiama stylesheets and `src/index.css` are preserved.
- Added responsive image sizing and visible React Icons dropdown arrows.
- Google Map Locations page now has an embedded Google map.

## Change images later
All supplied image paths are listed in `src/data/fiamaImages.js`. Change the path there to replace an image used by the pages.

## Important
The supplied 19 files are garden/flower lifestyle photographs rather than isolated product packshots. They are used as temporary visual images for product cards as requested; replace those paths with final product photos when you have them.

I could not run a full production build in this environment because npm registry access was unavailable. Local dependency installation and `npm run build` should be run on your computer after extracting the ZIP.
