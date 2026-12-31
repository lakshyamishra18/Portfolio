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
      'CropLift helps farmers with small loads share a vehicle to the mandi. They split the fare, and the trip is booked only when every farmer and the driver agree.',
    details:
      'A farmer with ten crates of vegetables shouldn’t have to pay for a whole truck. Drivers lose money too when they run half empty. I came across this problem while exploring rural freight for CodeBuild 2.0. CropLift lets a driver carry produce from several farms to different mandis (wholesale markets) when the route, timing and space allow it.',
    highlights: [
      {
        label: 'From pickup to delivery',
        text: 'Farmers describe their loads and review offers. Drivers register a vehicle, set its limits and check the stops and fare. Staff review vehicles and handle delivery issues. Each load has pickup and delivery records and a receipt.',
      },
      {
        label: 'Planning the route',
        text: 'The React interface talks to a FastAPI server backed by PostgreSQL. Google OR-Tools plans pickups and drop-offs around time windows, weight limits and crate capacity.',
      },
      {
        label: 'Splitting the fare',
        text: 'I first thought weight alone would be enough. If two loads leave at the first mandi and a third travels farther, that extra distance matters. The split accounts for space and distance, in whole rupees.',
      },
      {
        label: 'The hardest part',
        text: 'Imagine three farmers sharing a ₹1,080 trip. If one cancels, the route and fares need another look. I wanted to protect the agreed fares and give the remaining farmers and driver a chance to approve the revised plan.',
      },
      {
        label: 'My role',
        text: 'I worked out the farmer and driver workflows, set the booking rules, reviewed the screen designs and checked sample bookings from both sides.',
      },
      {
        label: 'Where it stands',
        text: 'The prototype is in English and uses test payments. I still need to check live truck routes and try it with farmers and drivers on a market day. Hindi booking, SMS updates and live tracking are on my list.',
      },
    ],
    tags: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'OR-Tools'],
  },
  {
    id: 'portfolio',
    eyebrow: 'PERSONAL PROJECT',
    title: 'Personal Portfolio',
    repo: 'https://github.com/lakshyamishra18/Portfolio',
    statusLabel: 'Still improving',
    preview: 'compare',
    summary:
      'The site you’re on. It has light and dark themes, works on phone and laptop, and has a contact form that reaches my email.',
    details:
      'This is my own space on the web: who I am, what I’m learning and what I’ve built, all on one page. I plan to keep updating it as I learn more.',
    highlights: [
      {
        label: 'How I built it',
        text: 'I used AI tools to build it. The first version came from Google AI Studio. I then reworked it section by section in Antigravity, removing effects that got in the way, correcting the text and making it simpler to use on a phone.',
      },
      {
        label: 'Good to know',
        text: 'It is still a work in progress. I’ll add more projects here as I finish them.',
      },
    ],
    tags: ['React', 'JavaScript', 'CSS', 'Vite', 'Formspree'],
  },
];
