# Lakshya Mishra · lakshya.dev

A single-page portfolio built with React 19, JavaScript, HTML and CSS. The page introduces me, shows how I learn, and includes a project preview with a dark and light comparison slider. Visitors can switch themes, explore skills and send a message through Formspree.

## Tech stack

| Part | Technology |
| --- | --- |
| Page and interface | HTML, CSS, JavaScript, React 19 and JSX |
| Animations | CSS transitions, Motion for React, the Web Animations API and Canvas |
| Icons | Lucide React and custom SVGs |
| Contact form | Formspree via the browser Fetch API |
| Build tools | Vite with the React and Tailwind CSS plugins |
| Code checks | ESLint and Node.js test runner |

## Run locally

Use Node.js 24 with npm. The committed lockfile pins the dependencies.

```bash
git clone https://github.com/lakshyamishra18/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/) or the URL Vite prints in the terminal. Save a source file to see the change in the browser.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server and reloads edited modules. |
| `npm run lint` | Checks JavaScript and JSX for problems such as missing imports and unused variables. |
| `npm test` | Runs the unit tests with Node's built-in test runner. |
| `npm run build` | Generates the production site in `dist/`. |
| `npm run preview` | Serves the last production build locally. Run the build first. |
| `npm run clean` | Removes the generated `dist/` folder. |

## Start here

Read [index.html](index.html), [main.jsx](src/main.jsx) and [App.jsx](src/App.jsx) in that order. These three files show how the page starts and where each section appears.

1. **index.html** sets the initial theme before the first paint, loads the font and styles, and provides the `root` element. It also contains search metadata, social previews, structured data and fallback content for browsers with JavaScript disabled.
2. **main.jsx** mounts the React app inside `root`.
3. **App.jsx** renders the header, seven main sections, dividers and footer. It passes the current theme to the parts that need it and connects the footer's **Write a message** button to the name field in the contact form.

The navigation uses links such as `#projects` and `#connect`. Each link points to an element ID on the same page.

## Folder guide

```text
Portfolio/
├── index.html              Page shell and search metadata
├── public/                 Files served at fixed URLs
│   └── assets/             Font, favicon, divider patterns and preview images
├── src/
│   ├── main.jsx            React entry point
│   ├── App.jsx             Page layout and shared state
│   ├── sections/           One folder per visible section
│   ├── components/         Shared UI, icons and background animation
│   ├── data/               Images and profile links used in several places
│   ├── hooks/              Theme, scrolling, preloading and swipe interactions
│   ├── styles/             Global CSS and the stylesheet import order
│   ├── utils/              Shared calculations and pointer effects
│   └── assets/portraits/   Portraits imported by the app
├── package.json            Commands and dependencies
├── package-lock.json       Exact npm dependency versions
├── vite.config.js          React and Tailwind CSS plugins, local server settings
├── eslint.config.js        JavaScript and JSX lint rules
├── jsconfig.json           JavaScript and JSX editor settings
└── .gitignore              Generated files and local settings excluded from Git
```

## Where to edit each section

Each folder in [src/sections](src/sections) has a main JSX component. Open it first to see the layout. Lists and repeated content live in a nearby JavaScript file. Smaller components handle individual interactions.

| Section | Content and layout | Behavior |
| --- | --- | --- |
| [Header](src/sections/Header/Header.jsx) | [navigation.js](src/sections/Header/navigation.js) lists the section links. | [Brand.jsx](src/sections/Header/Brand.jsx) links the logo to the top of the page. [ThemeButtons.jsx](src/sections/Header/ThemeButtons.jsx) renders the switches. [DrawerFooter.jsx](src/sections/Header/DrawerFooter.jsx) contains the mobile theme control and profile links. Header keeps keyboard focus in the mobile drawer and handles Escape and the resume popover. |
| [Hero](src/sections/Hero/Hero.jsx) | [heroText.js](src/sections/Hero/heroText.js) holds the name and rotating lines. Hero contains the intro, buttons and scroll hint. | [HeroTitle.jsx](src/sections/Hero/HeroTitle.jsx) uses [typewriter.js](src/sections/Hero/typewriter.js) for timing. [RoleTicker.jsx](src/sections/Hero/RoleTicker.jsx) rotates the lines. [Portrait.jsx](src/sections/Hero/Portrait.jsx) handles tilt and clicks. [OrbitIllustration.jsx](src/sections/Hero/OrbitIllustration.jsx) draws the SVG rings. |
| [About](src/sections/About/About.jsx) | Edit the biography in About and the education cards in [aboutFacts.js](src/sections/About/aboutFacts.js). | [FactCard.jsx](src/sections/About/FactCard.jsx) reveals the detail on hover. Tap or use Enter or Space to toggle the detail on touch or keyboard. |
| [Approach](src/sections/Approach/Approach.jsx) | [learningSteps.js](src/sections/Approach/learningSteps.js) defines each learning step. [LearningIcons.jsx](src/sections/Approach/LearningIcons.jsx) contains the illustrations. | Approach renders the steps and the connecting line. It shares swipe controls with Roadmap. |
| [Skills](src/sections/Skills/Skills.jsx) | [skills.js](src/sections/Skills/skills.js) defines filter tabs, tracks, tools and notes. [SkillIcons.jsx](src/sections/Skills/SkillIcons.jsx) contains the icons. | Skills arranges each track in a row. The tabs highlight a track. [SkillCard.jsx](src/sections/Skills/SkillCard.jsx) shows the learning focus and opens a note when a visitor selects a tool. |
| [Roadmap](src/sections/Roadmap/Roadmap.jsx) | [roadmap.js](src/sections/Roadmap/roadmap.js) holds the current learning goals, statuses and focus areas. | Roadmap renders each track and manages the selected card through the shared carousel hook. |
| [Projects](src/sections/Projects/Projects.jsx) | [projects.js](src/sections/Projects/projects.js) holds the title, status, summary, detail sections, repository URL and technology tags. | [ProjectCard.jsx](src/sections/Projects/ProjectCard.jsx) handles **Read more**. [ThemeComparison.jsx](src/sections/Projects/ThemeComparison.jsx) controls the slider and presets. [PreviewIcons.jsx](src/sections/Projects/PreviewIcons.jsx) supplies the handle and fallback icon. |
| [Connect](src/sections/Connect/Connect.jsx) | Connect contains the invitation. [SocialLinks.jsx](src/sections/Connect/SocialLinks.jsx) displays the shared profiles and tooltips. | [ContactForm.jsx](src/sections/Connect/ContactForm.jsx) manages input, errors and submission status. [contact.js](src/sections/Connect/contact.js) validates fields and sends the request. |
| [Footer](src/sections/Footer/Footer.jsx) | Footer contains the callout, bio and copyright. [footerLinks.js](src/sections/Footer/footerLinks.js) lists the Explore links. | It uses the shared profile list, theme switch and contact shortcut. The back-to-top link targets `#top`. |

## Common edits

**Change a profile URL.** Find the profile by its `key` in [socialProfiles.js](src/data/socialProfiles.js) and update `href`. The mobile drawer, Connect and Footer read the same list. The footer shows external profiles only. The email link uses a `mailto:` URL.

**Add a skill.** In [skills.js](src/sections/Skills/skills.js), add the tool name to a track's `tools` array. Use the same spelling as a key in `TOOL_NOTES`. For example, adding `'Git'` to the design track requires a `Git` entry in the notes object. The card displays the note on click.

**Update a project.** Edit `PROJECTS` in [projects.js](src/sections/Projects/projects.js). Give each entry a unique `id`. The summary stays visible above the buttons. **Read more** shows `details.overview` and `details.story` below the preview and summary. Each block has a title and either paragraphs or a list of items. The headings form an accordion on every screen size. Open a heading to read one topic at a time. The portfolio card uses the comparison slider through its `preview` setting. For CropLift, put a 16:9 screenshot in `public/assets/croplift.jpg` and set its `image` to `/assets/croplift.jpg`. Update `imageAlt` to describe the screen. An empty `image` shows the illustrated placeholder. Both GitHub buttons open in a new tab.

**Replace images.** The two portraits in [src/assets/portraits](src/assets/portraits) are imported by [images.js](src/data/images.js). Vite gives them hashed filenames during the build. The comparison images in [public/assets](public/assets) keep their names. Replace `portfolio-full-dark.jpg` and `portfolio-full-light.jpg` together so the slider compares matching views.

## Shared behavior

- **Theme** — [useTheme.js](src/hooks/useTheme.js) uses the theme selected by index.html before the first paint. First visits use light mode. The hook saves the visitor’s choice under `lakshya-theme` in local storage and listens for changes in other tabs. [themeTransition.css](src/styles/themeTransition.css) reveals the new theme in a circle from the pressed control. The switch animates separately above the page. [useImagePreload.js](src/hooks/useImagePreload.js) loads both portraits and previews after the initial page load.
- **Scrolling** — [useScrollEffects.js](src/hooks/useScrollEffects.js) schedules updates once per animation frame. [measureLayout.js](src/hooks/scroll/measureLayout.js) records element positions when the layout changes. [sectionEffects.js](src/hooks/scroll/sectionEffects.js) updates heading lines, cards and the learning sequence. [updateProgress.js](src/hooks/scroll/updateProgress.js) updates the bar and ring rendered by [ScrollProgress.jsx](src/components/ScrollProgress.jsx).
- **Carousels** — [CarouselControls.jsx](src/components/CarouselControls.jsx) places arrows beside the learning and roadmap cards on screens up to 1100px wide. The first card only shows Next and the last only shows Previous. [useCarousel.js](src/hooks/useCarousel.js) tracks swipes and snaps to each card. Use Left, Right, Home or End on the dots or skill tabs.
- **Magnetic buttons** — [useMagneticButtons.js](src/hooks/useMagneticButtons.js) moves the main action towards the mouse and gives its label a stronger pull. The click area stays fixed. Touch devices and reduced-motion settings skip the magnetic effect.
- **Swipe cards** — [useCarousel.js](src/hooks/useCarousel.js) tracks the active card and scrolls to the selected one. [CarouselControls.jsx](src/components/CarouselControls.jsx) renders the dots and counter for Approach and Roadmap.
- **Background** — [BackgroundCanvas.jsx](src/components/background/BackgroundCanvas.jsx) handles resizing, pointer movement and animation timing. [drawFrame.js](src/components/background/drawFrame.js) updates each frame using [stars.js](src/components/background/stars.js) and [orbits.js](src/components/background/orbits.js).
- **Pointer effects** — [InteractiveCursor.jsx](src/components/InteractiveCursor.jsx) follows the mouse on desktop. [cursorTarget.js](src/components/cursorTarget.js) picks the label under the pointer. [cardSpotlight.js](src/utils/cardSpotlight.js) sets the card highlight position and exports the shared easing curve.
- **Shared markup** — [SectionHeading.jsx](src/components/SectionHeading.jsx) renders the title and its scroll indicator. [SectionDivider.jsx](src/components/SectionDivider.jsx) renders the patterned strip. [ThemeIcons.jsx](src/components/ThemeIcons.jsx) and [SocialIcons.jsx](src/components/SocialIcons.jsx) contain the shared SVGs.

## Styles and public files

[app.css](src/styles/app.css) lists the stylesheets in load order. Start there when several files target the same element. Global styles load first, followed by shared components and section styles. A section's CSS sits next to its JSX.

| File | What to look for |
| --- | --- |
| [theme.css](src/styles/theme.css) | Inter font, color variables, spacing and theme-specific values |
| [base.css](src/styles/base.css) | Default element styles, page containers and basic layout |
| [motion.css](src/styles/motion.css) | Shared animations and reduced-motion settings |
| [buttons.css](src/styles/buttons.css) | Button interaction states |
| [cards.css](src/styles/cards.css) | Card highlights and section dividers |
| [responsive.css](src/styles/responsive.css) | Section headings and mobile carousel controls |
| [themeOverrides.css](src/styles/themeOverrides.css) | Final surface, button and contrast rules |

For a specific detail, search for its JSX class in the matching section folder. For example, the slider's `comparison-range` styles are in [ThemeComparison.css](src/sections/Projects/ThemeComparison.css). The typed heading uses [HeroTitle.css](src/sections/Hero/HeroTitle.css), and the portrait uses several files in [Hero](src/sections/Hero).

[public](public) also contains the [web manifest](public/site.webmanifest), [robots.txt](public/robots.txt), [sitemap](public/sitemap.xml) and two plain-text summaries in [llms.txt](public/llms.txt) and [llms-full.txt](public/llms-full.txt). When profile details change, check those summaries and the metadata in `index.html` alongside the visible page.

## Contact form and testing

Hold the send button for 750 ms and release inside it to send. Moving outside cancels the hold. Keyboard users can activate the button twice to confirm. The form checks the name, email and message before sending. It focuses the first invalid field. A hidden field catches automated submissions. [contact.js](src/sections/Connect/contact.js) posts the trimmed values to Formspree and cancels requests after 20 seconds. A successful request clears the fields. An error leaves the draft in place.

Run `npm run lint`, `npm test` and `npm run build` before publishing changes. The tests cover [typewriter timing](src/sections/Hero/typewriter.test.js) and [scroll calculations](src/utils/scrollMath.test.js). [scrollMath.js](src/utils/scrollMath.js) contains the scroll, portrait tilt and device-size calculations.

For a quick browser check, try the menu and Escape key on a narrow screen, change the theme and reload, open and close a skill note with the plus and minus controls, and move the project slider with the arrow keys. Submit an empty form to check validation. Use a mocked request for delivery tests.

## Links

[GitHub](https://github.com/lakshyamishra18) · [LinkedIn](https://www.linkedin.com/in/lakshya-mishra-53b80b434/) · [LeetCode](https://leetcode.com/u/Laksh_ya18/)
