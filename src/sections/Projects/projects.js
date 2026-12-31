export const PROJECTS = [
  {
    id: 'croplift',
    eyebrow: 'SHARED FARM TRANSPORT',
    title: 'CropLift',
    statusLabel: 'In progress',
    summary:
      'A farmer with ten crates shouldn’t have to pay for a whole truck. CropLift lets nearby farmers share a vehicle to the mandi, split the fare and confirm the trip once everyone agrees.',
    details:
      'The idea came from a rural freight problem I read while exploring CodeBuild 2.0. A driver can carry produce from several farms to different wholesale markets when the stops, timing and available space line up.',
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
        text: 'This is an English-language prototype. Payments use test mode and live truck routing still needs verification. I’d like to test it with farmers and drivers on a market day before adding Hindi booking, SMS updates and live tracking.',
      },
    ],
    tags: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'OR-Tools'],
  },
  {
    id: 'portfolio',
    eyebrow: 'PERSONAL PROJECT',
    title: 'Personal Portfolio',
    statusLabel: 'Still improving',
    preview: 'compare',
    summary:
      'This is the site you’re on. It brings my projects, skills and learning journey together in one place, with light and dark themes, a layout that adapts to your screen and a contact form that reaches my inbox.',
    details:
      'I wanted a space that could grow with me through college. The challenge was making the same page easy to explore on a phone, a laptop or with just a keyboard. I’ve been refining it one section at a time.',
    highlights: [
      {
        label: 'Two themes, one page',
        text: 'CSS variables change the colours across the site. Your browser remembers the theme you choose, and the slider lets you compare both versions side by side.',
      },
      {
        label: 'How it’s organised',
        text: 'React components handle the layout and interactions. Each section keeps its content and styles close to the code that uses them, so I can update a project without digging through the entire page.',
      },
      {
        label: 'Getting in touch',
        text: 'The form checks your details before sending them through Formspree. If the request fails, your message stays in the form so you can try again.',
      },
    ],
    tags: ['React', 'JavaScript', 'CSS', 'Vite', 'Formspree'],
  },
];
