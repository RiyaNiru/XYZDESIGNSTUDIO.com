export type Project = {
  slug: string;
  title: string;
  location: string;
  type: "Residential" | "Penthouse" | "Villa/Farmhouse" | "Commercial" | "Hospitality";
  area: string;
  year: string;
  scope: string;
  cover: string;
  intro: string;
  brief: string;
  approach: string;
  quote: { text: string; author: string };
  images: { src: string; caption: string }[];
};

export const projects: Project[] = [
  {
    slug: "the-ivory-house",
    title: "The Ivory House",
    location: "Gurgaon",
    type: "Residential",
    area: "3,200 sq ft",
    year: "2024",
    scope: "Turnkey interiors — false ceilings, modular kitchen, furniture, lighting",
    cover:
      "https://images.pexels.com/photos/28853362/pexels-photo-28853362.jpeg?auto=compress&cs=tinysrgb&w=1600",
    intro:
      "A family apartment re-imagined around light, layered ceilings and quiet, warm materials.",
    brief:
      "A young family moving into a builder-floor apartment wanted interiors that felt open and calm — a home that would hold everyday life without visual noise, completed within a defined budget before they moved in.",
    approach:
      "We kept the palette to ivory, greige and a single espresso accent, then let the ceilings do the sculptural work: cove-lit gypsum trays in the living room and bedrooms create soft, indirect light after dark. A modular kitchen in matte laminate with a quartz counter anchors one wall, while custom joinery hides storage in plain sight.",
    quote: {
      text: "The team understood both our taste and our budget. They delivered both — on schedule, with a well-mannered crew on site every day.",
      author: "Homeowner, The Ivory House",
    },
    images: [
      {
        src: "https://images.pexels.com/photos/41491639/pexels-photo-41491639.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Living room — cove-lit gypsum ceiling over ivory upholstery",
      },
      {
        src: "https://images.pexels.com/photos/39829584/pexels-photo-39829584.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Kitchen — marble counters, brushed hardware, concealed storage",
      },
      {
        src: "https://images.pexels.com/photos/39829428/pexels-photo-39829428.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Master bedroom — warm wood paneling behind the bed",
      },
      {
        src: "https://images.pexels.com/photos/12281846/pexels-photo-12281846.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Reading corner in quiet greige tones",
      },
      {
        src: "https://images.pexels.com/photos/8082195/pexels-photo-8082195.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Bathroom — large-format marble tiles, backlit mirror",
      },
    ],
  },
  {
    slug: "penthouse-above-the-ridge",
    title: "Penthouse Above the Ridge",
    location: "New Delhi",
    type: "Penthouse",
    area: "4,500 sq ft",
    year: "2024",
    scope: "Full interiors — space planning, ceiling design, custom furniture, styling",
    cover:
      "https://images.pexels.com/photos/34377945/pexels-photo-34377945.jpeg?auto=compress&cs=tinysrgb&w=1600",
    intro:
      "Evening light, deep seating and a ceiling plane that moves through every room of this duplex penthouse.",
    brief:
      "The clients entertain often and wanted a penthouse that shifted character between day and night — bright and open for weekend brunches, layered and intimate for evening gatherings.",
    approach:
      "A continuous gypsum ceiling with recessed and cove lighting travels through the living and dining rooms, blurring the boundary between them. Bronze and olive accents sit against travertine-toned stone, while a curated mix of bespoke seating keeps the plan flexible for entertaining.",
    quote: {
      text: "They suggested modular and budget-smart options wherever it mattered, and premium pieces where we would see them every day. The advice was honest.",
      author: "Client, Penthouse Above the Ridge",
    },
    images: [
      {
        src: "https://images.pexels.com/photos/34989208/pexels-photo-34989208.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Open living and dining under a continuous ceiling plane",
      },
      {
        src: "https://images.pexels.com/photos/14598479/pexels-photo-14598479.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Dining — marble table with bronze accents",
      },
      {
        src: "https://images.pexels.com/photos/39828909/pexels-photo-39828909.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Lounge seating by the window wall",
      },
      {
        src: "https://images.pexels.com/photos/39829272/pexels-photo-39829272.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Media wall in fluted panelling",
      },
    ],
  },
  {
    slug: "the-farmhouse-retreat",
    title: "The Farmhouse Retreat",
    location: "Chhatarpur, New Delhi",
    type: "Villa/Farmhouse",
    area: "6,000 sq ft",
    year: "2023",
    scope: "Complete interiors — woodwork, false ceilings, kitchens, bathroom design",
    cover:
      "https://images.pexels.com/photos/8092433/pexels-photo-8092433.jpeg?auto=compress&cs=tinysrgb&w=1600",
    intro:
      "A weekend farmhouse layered in wood, stone and candle-warm light — built for slow Sundays and full tables.",
    brief:
      "A extended family wanted their weekend farmhouse to feel rooted and warm — a contrast to city life — with hard-working finishes that could take crowds, children and long dinners.",
    approach:
      "Timber panelling, vintage-toned stone and deep wood joinery give the rooms their warmth. The dining room is the heart of the plan, sized for eighteen; a secondary outdoor kitchen handles the overflow. Ceilings stay simple — wood and white plaster — letting textures and light do the work.",
    quote: {
      text: "Every technician on site was skilled and courteous. The woodwork especially — you can feel it in the joints.",
      author: "Client, The Farmhouse Retreat",
    },
    images: [
      {
        src: "https://images.pexels.com/photos/8092429/pexels-photo-8092429.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Dining room — a table for the whole family",
      },
      {
        src: "https://images.pexels.com/photos/1327369/pexels-photo-1327369.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Chandelier-lit evening dining",
      },
      {
        src: "https://images.pexels.com/photos/6663039/pexels-photo-6663039.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Bedroom in layered warm lighting",
      },
      {
        src: "https://images.pexels.com/photos/5998031/pexels-photo-5998031.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Breakfast corner in solid wood",
      },
    ],
  },
  {
    slug: "the-greige-apartment",
    title: "The Greige Apartment",
    location: "Noida",
    type: "Residential",
    area: "2,100 sq ft",
    year: "2023",
    scope: "Turnkey interiors — false ceiling, modular kitchen, wardrobes, painting",
    cover:
      "https://images.pexels.com/photos/12289395/pexels-photo-12289395.jpeg?auto=compress&cs=tinysrgb&w=1600",
    intro:
      "A first home kept deliberately simple — warm grey surfaces, one statement ceiling, and light doing the rest.",
    brief:
      "First-time homeowners with a clear brief: maximum value, minimum fuss. They wanted their apartment finished in a fixed envelope with no compromise on the kitchen or the false ceiling.",
    approach:
      "We concentrated the budget where it is touched daily — a hard-working modular kitchen, wardrobe internals and a cove-lit ceiling in the living room — and kept everything else restrained. Greige walls and light upholstery make the compact plan read larger than its footprint.",
    quote: {
      text: "They worked within my budget and saved me money with smart design suggestions. Delivered on time.",
      author: "Client, The Greige Apartment",
    },
    images: [
      {
        src: "https://images.pexels.com/photos/12281850/pexels-photo-12281850.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Living room in soft greige",
      },
      {
        src: "https://images.pexels.com/photos/7031211/pexels-photo-7031211.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Kitchen — grey marble island, pendant lighting",
      },
      {
        src: "https://images.pexels.com/photos/39733024/pexels-photo-39733024.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Bedroom with soft, low lighting",
      },
    ],
  },
  {
    slug: "atelier-workspace",
    title: "Atelier Workspace",
    location: "Gurgaon",
    type: "Commercial",
    area: "1,800 sq ft",
    year: "2022",
    scope: "Office interiors — ceiling design, workstations, lighting, flooring",
    cover:
      "https://images.pexels.com/photos/33898341/pexels-photo-33898341.jpeg?auto=compress&cs=tinysrgb&w=1600",
    intro:
      "A boutique office where a geometric ceiling with recessed light becomes the only decoration the room needs.",
    brief:
      "A growing design consultancy wanted a compact office that felt composed and quiet — a place for focused work and confident client meetings, without a corporate fit-out feel.",
    approach:
      "The ceiling carries the identity: a geometric gypsum grid with recessed lighting, kept crisp above minimal oak workstations. Storage walls in fluted panelling double as acoustic softening for meeting rooms.",
    quote: {
      text: "Professional, punctual, and good to work with. The team respected our timelines because we had a business to run.",
      author: "Founder, Atelier Workspace",
    },
    images: [
      {
        src: "https://images.pexels.com/photos/33898341/pexels-photo-33898341.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "The geometric gypsum ceiling grid",
      },
      {
        src: "https://images.pexels.com/photos/8134773/pexels-photo-8134773.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Oak-lined corridor with flush doors",
      },
      {
        src: "https://images.pexels.com/photos/7166933/pexels-photo-7166933.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Meeting room in beige and black",
      },
    ],
  },
  {
    slug: "cafe-olive",
    title: "Café Olive",
    location: "Delhi",
    type: "Hospitality",
    area: "1,200 sq ft",
    year: "2022",
    scope: "Interior design and execution — ceiling, lighting, seating, bar counter",
    cover:
      "https://images.pexels.com/photos/29071945/pexels-photo-29071945.jpeg?auto=compress&cs=tinysrgb&w=1600",
    intro:
      "A neighbourhood café in olive and brass — low light, warm wood and corners that invite staying longer.",
    brief:
      "First-time restaurateurs needed a café that photographed beautifully, seated efficiently and could be built within a lean, opening-date-driven budget.",
    approach:
      "We designed the lighting to flatter both the food and the room: pendant clusters over tables, wash lighting in the gypsum ceiling reveals, and candle-warm accents on the bar. Olive-painted panelling and vintage artwork give the compact space a sense of history.",
    quote: {
      text: "Guests ask who designed the place almost every week. It still feels fresh years on.",
      author: "Owner, Café Olive",
    },
    images: [
      {
        src: "https://images.pexels.com/photos/29071945/pexels-photo-29071945.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Dining room in olive and candle tones",
      },
      {
        src: "https://images.pexels.com/photos/24461264/pexels-photo-24461264.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "Wood and ambient light at the long table",
      },
      {
        src: "https://images.pexels.com/photos/8092425/pexels-photo-8092425.jpeg?auto=compress&cs=tinysrgb&w=1400",
        caption: "The breakfast room under pendant lights",
      },
    ],
  },
];

export const projectTypes = ["All", "Residential", "Penthouse", "Villa/Farmhouse", "Commercial", "Hospitality"] as const;

export const featured = [projects[0], projects[1], projects[2]];

export const services = [
  {
    title: "Full-Service Interior Design",
    description:
      "Complete design of your home from space planning to the final styling — one team, one point of responsibility, no gaps between drawing and reality.",
  },
  {
    title: "Turnkey Execution",
    description:
      "We build what we draw. Civil work, electrical, false ceilings, flooring, painting, carpentry and installation — managed on site by our own supervisors, delivered on schedule.",
  },
  {
    title: "Designer False Ceilings",
    description:
      "Gypsum and pop ceilings — cove lighting, layered trays, geometric grids. Our most-recommended craft, refined over hundreds of homes.",
  },
  {
    title: "Modular Kitchens",
    description:
      "Kitchens planned around how you actually cook, in finishes from economical laminates to premium acrylics, with counters and hardware that last.",
  },
  {
    title: "Custom Furniture & Woodwork",
    description:
      "Bespoke wardrobes, panelling, doors and furniture made in our workshops by carpenters who have been with the studio for years.",
  },
  {
    title: "Space Planning",
    description:
      "The quiet first step that decides everything — how rooms connect, where light lands, how storage disappears into the plan.",
  },
  {
    title: "Renovation",
    description:
      "Structural, thoughtful updates to homes you already love — sequenced to let you keep living in them wherever possible.",
  },
  {
    title: "Design Consultation",
    description:
      "A focused session with the studio for advice, layouts, materials and budget planning — useful even if you build with someone else.",
  },
];

export const processSteps = [
  {
    number: "01",
    title: "Discovery",
    duration: "Week 1",
    description:
      "We visit your site, understand how you live, and align on scope, timeline and budget. You receive a clear proposal — no surprises later.",
  },
  {
    number: "02",
    title: "Concept & Moodboards",
    duration: "Weeks 2–3",
    description:
      "Direction, palette and material stories presented as curated boards, so you can see the feeling of the home before a single drawing.",
  },
  {
    number: "03",
    title: "Design Development & 3D",
    duration: "Weeks 4–6",
    description:
      "Layouts, joinery and lighting are resolved, then visualised in detail so every decision is made before work begins.",
  },
  {
    number: "04",
    title: "Material Selection",
    duration: "Weeks 6–7",
    description:
      "Together, in our material library and at supplier showrooms — tiles, stone, laminates, fabrics — with honest guidance at every price point.",
  },
  {
    number: "05",
    title: "Execution & Site Management",
    duration: "8–16 weeks",
    description:
      "Our own supervisors run the site on a published schedule, with photos and milestone updates shared with you throughout.",
  },
  {
    number: "06",
    title: "Styling & Handover",
    duration: "Final week",
    description:
      "Furnishing, art, lighting scenes and a deep clean — then a walkthrough with you, and a home that is finished, not almost finished.",
  },
];

export const testimonials = [
  {
    text: "I am so happy with my home design created by XYZ Design Studio. The workers are well trained and so pleasant in behaviour. The team leader carries 20 years of experience — and it shows in his work.",
    author: "XYZ",
    detail: "Home interior, Delhi",
  },
  {
    text: "The workers are well behaved and skilled. Thanks to the team lead for guiding them all.",
    author: "XYZ",
    detail: "Home interior, Delhi NCR",
  },
  {
    text: "They understand both taste and budget — and the team fulfilled both. I am thankful to all of them.",
    author: "XYZ",
    detail: "Residential project",
  },
  {
    text: "Professional with time, good quality items, and good recommendations — from economical to high-end. They delivered on time. I will recommend them to my friends and relatives.",
    author: "XYZ",
    detail: "Google Review · Local Guide",
  },
  {
    text: "The supervision is so good. Most things were provided cost-effectively. Thanks to all.",
    author: "XYZ",
    detail: "Home interior, Delhi NCR",
  },
  {
    text: "They are experts in false ceiling and designer ceilings. I love the gypsum ceiling they installed at my home — at an economical price.",
    author: "XYZ",
    detail: "False ceiling project",
  },
  {
    text: "We have had a good experience. Very professional workers, excellent service across the whole Delhi NCR.",
    author: "XYZ",
    detail: "Google Review",
  },
  {
    text: "The designer understood my requirements and designed accordingly. Their modular products are the best.",
    author: "XYZ",
    detail: "Modular kitchen & products",
  },
];

export const stats = [
  { value: "20+", label: "Years of craft" },
  { value: "400+", label: "Homes completed" },
  { value: "4.6", label: "Google rating · 92 reviews" },
  { value: "NCR-wide", label: "Delhi · Gurgaon · Noida" },
];
