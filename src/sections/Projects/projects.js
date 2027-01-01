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
      'CropLift helps farmers share a vehicle to transport their crops to nearby markets. It matches farmers travelling in the same direction, plans efficient routes, and fairly splits transport costs, helping farmers save money and drivers make better use of their vehicles.',
    tags: ['React', 'TypeScript', 'Python', 'FastAPI', 'PostgreSQL', 'OR-Tools'],
    details: {
      subtitle: 'Shared agricultural freight and intelligent vehicle routing',
      overview: [
        {
          title: 'About this project',
          paragraphs: [
            'Small-scale farmers often need to transport produce to wholesale markets without having enough cargo to justify hiring an entire vehicle. At the same time, local transport operators frequently travel with unused carrying capacity, reducing the profitability of their trips.',
            'CropLift is an agricultural logistics prototype designed to address both problems through shared freight. It enables farmers travelling along compatible routes to share a single vehicle, even when their pickup points and destination markets differ. The system considers available vehicle capacity, delivery time windows, travel distances and the individual requirements of each shipment to coordinate shared transportation.',
            'The goal is to make agricultural freight more affordable for farmers while helping local drivers make better use of their vehicles.',
          ],
        },
        {
          title: 'Core features',
          items: [
            'Farmer booking: Farmers can enter their pickup and destination, specify their load, compare available transport options and review estimated fares before confirming a booking.',
            'Driver onboarding and trip management: Drivers can register their vehicles, define weight and crate capacity, set their availability and review proposed routes, pickup stops and earnings before accepting a trip.',
            'Shared freight: Compatible shipments can be grouped into a single trip based on their routes, timing and available vehicle space.',
            'Vehicle verification: An administrative workflow supports vehicle approval and the management of delivery-related issues.',
            'Shipment tracking and records: The prototype includes workflows for recording pickups, deliveries and individual shipment receipts.',
            'Cancellation recovery: The trip-planning design accounts for cancellations before departure, recalculating the route and fare terms for the remaining participants.',
          ],
        },
        {
          title: 'How it works',
          paragraphs: [
            'CropLift is designed as a full-stack application with a React frontend, a FastAPI backend and a PostgreSQL database. Google OR-Tools is used for route optimisation, considering multiple pickup and delivery locations, time windows, vehicle weight limits and crate capacity.',
            'The fare allocation model accounts for both the space occupied by a shipment and the distance it travels. A proposed shared trip requires agreement from the participating farmers and the driver before confirmation, ensuring that pricing and trip conditions remain transparent.',
            'The route-planning approach is based on mathematical optimisation rather than an AI-generated route.',
          ],
        },
        {
          title: 'Key engineering challenge',
          paragraphs: [
            'One of the most challenging aspects of designing a shared freight system is handling cancellations without creating a chain reaction. For example, if three farmers share a ₹1,080 trip and one cancels, the remaining farmers may no longer accept the revised price, while the driver\'s expected earnings also change.',
            'The design addresses this by recalculating the remaining trip, avoiding automatic changes to previously agreed fares and requiring fresh approval when revised terms are necessary. This helps balance affordability for farmers with predictable earnings for drivers.',
            'Another important challenge is fare allocation. A simple weight-based split does not account for the different distances travelled by each shipment or the physical space occupied by crates. The pricing model therefore considers multiple factors rather than weight alone.',
          ],
        },
      ],
      story: [
        {
          title: 'My role and development process',
          paragraphs: [
            'I independently identified the problem, designed the product concept, defined the farmer and driver workflows, and established the rules governing shipment matching, pricing, booking confirmations and cancellations.',
            'I explored different interface designs, refined the booking experience to reduce unnecessary complexity, and reviewed the prototype through practical user scenarios. AI-assisted development tools were used to support research, interface design and code implementation, while I directed the product decisions and evaluated the resulting workflows.',
          ],
        },
        {
          title: 'What I learned',
          paragraphs: [
            'Building CropLift helped me understand how a real-world logistics problem translates into software requirements, including resource allocation, route optimisation, pricing logic and coordination between multiple users.',
            'It also taught me the importance of defining expected system behaviour before implementation, considering edge cases early and testing features against realistic scenarios rather than focusing only on whether individual screens work.',
          ],
        },
        {
          title: 'Current status and limitations',
          paragraphs: [
            'CropLift is currently a functional prototype, not a deployed commercial service. It has not yet been validated with real farmers or transport operators. Route-planning tests use a controlled map-service setup, so live truck routing is not yet verified. Payments are test-only, and the current interface is in English.',
          ],
        },
        {
          title: 'Future scope',
          paragraphs: [
            'The next step is to validate the concept with farmers and drivers along an actual market-day route, measuring transport costs, waiting times, vehicle utilisation and driver earnings. Future improvements include Hindi and regional-language booking, SMS notifications, live GPS tracking, production-ready digital payments and return-trip load matching.',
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
      'I built this portfolio to share the thinking behind my projects. It’s also where I practise React, try out design ideas and learn from the things I have to rework.',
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
