export const PROJECTS = [
  {
    id: 'croplift',
    eyebrow: 'SHARED FARM TRANSPORT',
    title: 'CropLift',
    repo: 'https://github.com/lakshyamishra18/CropLift',
    image: '',
    imageAlt: 'CropLift screen for sending a load to the mandi',
    statusLabel: 'In progress',
    summary:
      'Lets farmers with small loads share one vehicle to the mandi. The fare is split between them, and a trip is booked only when everyone agrees to it.',
    tags: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'OR-Tools'],
    details: {
      overview: [
        {
          title: 'About this project',
          paragraphs: [
            'A farmer with only 10 crates of vegetables should not have to pay for a whole vehicle, especially when nearby farmers are sending produce the same way. Drivers lose money too when they run half empty. CropLift lets one vehicle carry loads from different farmers, even to different mandis (wholesale markets), when the route, timing and space allow it.',
            'The idea came to me while I was going through rural freight problem statements for the CodeBuild 2.0 hackathon. It is meant for farmers who send small loads and for local pickup and mini-truck drivers.',
          ],
        },
        {
          title: 'What you can do',
          items: [
            'Farmers can describe a load, check prices and transport before booking, and accept or decline an offer',
            'Drivers can register a vehicle with its weight and crate limits, open a shift, and see the route, stops and fare before accepting',
            'Staff review each vehicle before it can take loads, and handle delivery problems',
            'Every pickup and delivery is recorded, with a receipt for each load',
            'If someone cancels before the trip starts, the route and fares are worked out again for the others',
          ],
        },
        {
          title: 'How it works',
          paragraphs: [
            'A React front end talks to a Python (FastAPI) server with a PostgreSQL database. Google OR-Tools plans the order of pickups and drops within the time windows and within the vehicle’s weight and crate limits.',
            'The fare is split in whole rupees by how much room each load takes and how far it rides. A trip is confirmed only after every farmer and the driver accept the same terms. The route planning uses an optimisation solver, not an AI model.',
          ],
        },
      ],
      story: [
        {
          title: 'The hardest part',
          paragraphs: [
            'Cancellations. Say three farmers share a ₹1,080 trip and one drops out. If the other two are asked to pay more, they may cancel too, and the driver needs to know what they will now earn. My rule was to protect the fare the others had agreed to and to ask for approval again.',
          ],
        },
        {
          title: 'What I learned',
          paragraphs: [
            'I first thought splitting the fare by weight would be enough. It is not. If two loads get off at the first mandi and the third goes further, that extra distance has to be counted, and space depends on crates as well as weight. Building with an AI agent also taught me to write the expected behaviour first and then run test cases against it.',
          ],
        },
        {
          title: 'How I built it',
          paragraphs: [
            'I picked the problem, worked out the farmer and driver workflows and set the product rules. I reviewed UI drafts made in Stitch and asked for separate farmer and driver screens, no ready-made trips at the start and a simpler booking. AI tools helped with research, drafts and planning, and an AI coding agent wrote most of the code. I checked the screens and sample bookings from a user’s point of view.',
          ],
        },
        {
          title: 'Good to know',
          paragraphs: [
            'This is a prototype that has not been tried with real farmers or drivers. Tests use a stand-in for the road map service, so live truck routing is not verified yet. Payments run in test mode only, the screens are in English, and it is not deployed yet.',
          ],
        },
        {
          title: 'What’s next',
          paragraphs: [
            'First I want to try it with farmers and drivers on a regular market-day route and see how transport cost, waiting time, vehicle fill and driver earnings change. After that: booking in Hindi, SMS updates, live GPS tracking, digital payments and finding loads for the drive back from the mandi.',
          ],
        },
      ],
    },
  },
  {
    id: 'portfolio',
    eyebrow: 'PERSONAL PROJECT',
    title: 'Personal Portfolio',
    repo: 'https://github.com/lakshyamishra18/Portfolio',
    preview: 'compare',
    statusLabel: 'Still improving',
    summary:
      'The site you’re on. It has light and dark themes, works on phone and laptop, and has a contact form that reaches my email.',
    tags: ['React', 'JavaScript', 'HTML', 'CSS', 'Vite', 'Motion', 'Lucide React', 'Formspree'],
    details: {
      overview: [
        {
          title: 'About this project',
          paragraphs: [
            'This is my own space on the web: who I am, what I’m learning and what I’ve built, all on one page. I plan to keep updating it as I learn more.',
          ],
        },
        {
          title: 'What you can do',
          items: [
            'Switch between light and dark themes, and the site remembers your choice',
            'Drag a slider to compare the two themes',
            'Open a project to read how it works',
            'Send me a message from the contact form',
            'Use it on a phone, tablet or laptop, or with only a keyboard',
          ],
        },
        {
          title: 'How it works',
          paragraphs: [
            'It is a single page made with React and Vite and styled with plain CSS. Each theme is a set of CSS colour variables, so the whole page changes together.',
            'All the text and links sit in one data file, which makes updates quick. The contact form sends messages through Formspree, so the site needs no server of its own.',
          ],
        },
      ],
      story: [
        {
          title: 'How I built it',
          paragraphs: [
            'I used AI tools to build it. The first version came from Google AI Studio. I then reworked it section by section in Antigravity, removing effects that got in the way, correcting the text and making it simpler to use on a phone.',
          ],
        },
        {
          title: 'Good to know',
          paragraphs: [
            'It is still a work in progress. I’ll add more projects here as I finish them.',
          ],
        },
      ],
    },
  },
];
