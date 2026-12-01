# lab11-profiles: Developer Profiles

CS-301L Full Stack Web Development Lab 11: React Basics, JSX, Components, Props and Styling.

A Vite + React (JavaScript) page that shows an **About Me** section and a responsive grid of
developer profile cards. It uses only React, JSX, props and CSS (no state, no API calls).

## How to run

```bash
npm install
npm run dev        # development server (http://localhost:5173)
npm run build      # production build into dist/
npm run preview    # serve the production build (http://localhost:4173)
```

## Folder structure

```
src/
  main.jsx
  App.jsx                 (only composes the components)
  index.css               (global: reset, font, background)
  data/profiles.js        (array of 5 developers)
  components/
    Header.jsx        + Header.module.css      (media query < 600px)
    AboutMe.jsx       + AboutMe.module.css     (Task 2 JSX demo)
    ProfileList.jsx   + ProfileList.module.css (CSS Grid auto-fit)
    ProfileCard.jsx   + ProfileCard.module.css (hover, conditional classes, level bar)
    SkillList.jsx     + SkillList.module.css
    SkillBadge.jsx                             (inline style, colour prop with default)
    Footer.jsx        + Footer.module.css
screenshots/              (task1.png ... task6.png)
```

## Component tree

```
App
├── Header
├── AboutMe
├── ProfileList            (props: profiles, mentorId, onContact)
│   ├── ProfileCard  ×5    (props: name, role, level, isAvailable, skills, email, onContact, children)
│   │   └── SkillList      (props: skills, badgeColor)
│   │       └── SkillBadge ×n  (props: label, color)
└── Footer
```

## Where each requirement is

| Task | Where |
|------|-------|
| 1 Setup | `App.css` and starter images removed, `index.html` title is *Developer Profiles* |
| 2 JSX | `components/AboutMe.jsx`: variables, `startYear + 4`, `formatName()`, date and hour calculated outside the component, ternary greeting, `openToWork &&`, `map()` with `key`, Fragment, `className`, JSX comment, inline style object `cardStyle` |
| 3 Components | one file per component in `src/components/`, default exports, `App` only composes, Fragment in `App` and `AboutMe`, year in `Footer` calculated outside the function |
| 4 Props | `data/profiles.js`; `ProfileList` maps with `key={profile.id}`; `ProfileCard` destructures props with defaults `isAvailable = true`, `skills = []` (Ayesha has no `skills`, Bilal has no `isAvailable`); *No skills listed*; `children` (*Mentor of the month* on Sara's card); `onContact` → `alert("Contacting <name>")` via `onClick={() => onContact(name)}` |
| 5 Styling | global `index.css`; CSS Modules for Header, ProfileCard, ProfileList (+ others); card radius, shadow, `:hover`; conditional classes `available` / `unavailable` with *Not available* text; `SkillBadge` inline colour with default; level bar `width: ${level}%`; `:hover` and `:disabled` on the Contact button |
| 6 Responsive | `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`; `@media (max-width: 600px)` in `Header.module.css` |

To get the Task 2 "boolean off" screenshot, change `const openToWork = true;` to `false` in `AboutMe.jsx`.

## Reflection answers

**1. What is JSX, and why can the browser not run it directly?**
JSX is a syntax extension that lets us write HTML-like markup inside JavaScript. It is not valid
JavaScript, so the browser cannot parse it. A build tool (Vite with Babel/esbuild) compiles every
JSX tag into a normal function call (`React.createElement` / `jsx()`) before the browser runs it.

**2. Why must a component start with a capital letter, and why can it return only one root element?**
React treats lowercase tags as built-in HTML elements (`div`, `p`) and capitalised tags as
components, so a lowercase component would be rendered as an unknown HTML tag. A component returns
one value (a single function call result), so several siblings must be wrapped in one parent,
usually a Fragment `<>...</>` that adds no extra DOM node.

**3. What is the difference between a prop and a normal variable? Why must a component never change its props?**
A normal variable is created and owned inside the component. A prop is passed in by the parent and
belongs to the parent. Props are read-only: if a child changed them, the data would be out of sync
with its owner and React could not predict what to render. Components should be pure functions of their props.

**4. Why does every item in a map() list need a key, and why is the array index a poor key when items can be reordered?**
The key lets React match each list item between renders so it can update, move or remove only
the items that changed. If the index is used and items are reordered or inserted, the same index
now points to a different item, so React reuses the wrong DOM nodes and component state. A stable
unique id (like `id`) stays with its item.

**5. When would you choose a CSS Module, and when an inline style?**
A CSS Module is the default for component styles: it is scoped (class names are hashed), and it
supports pseudo-classes (`:hover`, `:disabled`), media queries and transitions. An inline style is
best for values that are calculated from props at render time, like the level bar width or the
badge colour. Inline styles cannot express `:hover` or media queries.
