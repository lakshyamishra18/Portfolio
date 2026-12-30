# lakshya.dev — Lakshya Mishra Portfolio

My personal portfolio website: who I am, what I am learning, and what I am building.

## Features
- Dark and light themes with a smooth transition that remembers your choice in `localStorage`
- Interactive dark/light theme comparison slider in the Projects section
- Responsive navigation for desktop, tablet, and mobile
- Contact form powered by Formspree with inline validation
- Self-hosted Inter variable font and accessible skip link / keyboard focus support

## Tech Stack
- React 19
- JavaScript (ES modules and JSX)
- Vite
- CSS
- Motion (`motion/react`)
- Lucide React
- Formspree (contact form)

Use .jsx for React components and .js for hooks, utilities, data, and configuration.

## Project Structure
```text
├── index.html          # HTML shell & metadata
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration
├── public/             # Fonts, favicon, preview images, SEO files
└── src/
    ├── main.jsx        # App entry point
    ├── App.jsx         # Page layout and section wiring
    ├── assets/         # Portrait images
    ├── components/     # Shared UI components
    ├── data/           # Portfolio content data
    ├── hooks/          # Theme, carousel, and scroll hooks
    ├── sections/       # Header, Hero, About, Approach, Skills, Roadmap, Projects, Connect, Footer
    ├── styles/         # Design tokens and base CSS
    └── utils/          # Helper utilities and tests
```

## Run Locally
```bash
npm ci
npm run dev
```

Build for production:
```bash
npm run build
```

Lint and run the unit tests:
```bash
npm run lint
npm test
```

## Links
- GitHub: https://github.com/lakshyamishra18
- LinkedIn: https://www.linkedin.com/in/lakshya-mishra-53b80b434/
- LeetCode: https://leetcode.com/u/Laksh_ya18/

## Note
Built with help from AI tools as part of my learning journey.
