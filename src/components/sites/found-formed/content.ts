export type ProjectImage = {
  src: string;
  alt: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  categories: string[];
  location: string;
  year: string;
  description: string;
  quoteA: string;
  quoteB: string;
  image: string;
  imageAlt: string;
  cardAspect: string;
  gallery: ProjectImage[];
};

export const projects: Project[] = [
  {
    slug: "sanur-house",
    title: "Sanur House",
    subtitle: "Industrial House In The Middle Of The Tropical Island",
    categories: ["Interior Design"],
    location: "Bali, Indonesia",
    year: "2024",
    description:
      "Sanur House is a luxury beach retreat in Bali designed by Found + Formed. Completed in 2020, it offers a harmonious blend of traditional Japanese aesthetics and modern sustainability practices. The home is designed to feel like a natural extension of its environment, with high-performance insulation and geothermal systems ensuring year-round comfort.",
    quoteA:
      "Harmonious blend of traditional Balinese aesthetics and modern sustainability practices.",
    quoteB:
      "Harmonious blend of traditional Balinese aesthetics and modern sustainability practices.",
    image: "/sites/found-formed/images/project-sanur.jpg",
    imageAlt:
      "Dark timber kitchen with a stone island looking into a tropical garden",
    cardAspect: "aspect-square",
    gallery: [
      {
        src: "/sites/found-formed/images/detail-sanur-1.jpg",
        alt: "Sanur House exterior glowing at dusk behind a lawn",
      },
      {
        src: "/sites/found-formed/images/detail-sanur-2.jpg",
        alt: "Lounge with a pale sectional sofa and floor-to-ceiling glass",
      },
      {
        src: "/sites/found-formed/images/detail-sanur-3.jpg",
        alt: "Low pavilion with a deep roof overhang and tropical planting",
      },
      {
        src: "/sites/found-formed/images/detail-sanur-wide.jpg",
        alt: "Sunlit lounge opening onto a green garden",
      },
    ],
  },
  {
    slug: "villa-cavaleri",
    title: "Villa Cavaleri",
    subtitle: "Luxurious Retreat in the Middle of Winery Field",
    categories: ["Architecture", "Interior Design"],
    location: "Florence, Italy",
    year: "2023",
    description:
      "Nestled amidst the rolling vineyards of Italy, Villa Cavaleri is a small, luxurious retreat that embodies elegance and serenity. Designed for discerning travelers, Villa Cavaleri boasts beautifully appointed interiors with premium furnishings, spacious living areas, and a fully equipped kitchen perfect for intimate gatherings. Outside, a private terrace and infinity pool invite guests to unwind while sipping world-class wines produced just steps away.",
    quoteA:
      "Combining modern sophistication with the timeless charm of Italian design.",
    quoteB:
      "Villa Cavaleri promises an unforgettable experience in the heart of Italy’s wine country.",
    image: "/sites/found-formed/images/project-villa.jpg",
    imageAlt: "Low modern villa glowing at dusk among trees",
    cardAspect: "aspect-[2/3]",
    gallery: [
      {
        src: "/sites/found-formed/images/detail-villa-1.jpg",
        alt: "Villa Cavaleri living room opening onto a vineyard terrace",
      },
      {
        src: "/sites/found-formed/images/detail-villa-2.jpg",
        alt: "Stone fireplace and warm seating in the villa lounge",
      },
      {
        src: "/sites/found-formed/images/detail-villa-3.jpg",
        alt: "Infinity pool reflecting the Tuscan sky",
      },
      {
        src: "/sites/found-formed/images/detail-sanur-2.jpg",
        alt: "Living room with a pale sofa and garden views",
      },
    ],
  },
  {
    slug: "lake-estate",
    title: "Lake Estate",
    subtitle: "A Tranquil Lakeside Escape",
    categories: ["Architecture"],
    location: "Constance Lake, Germany",
    year: "2023",
    description:
      "Surrounded by lush greenery and mirrored waters, this charming estate offers a perfect balance of comfort and nature’s beauty. The villa features warm, inviting interiors with rustic charm, including a snug living area with a fireplace, thoughtfully curated decor, and large windows framing picturesque views of the lake.",
    quoteA:
      "Lake Estate offers a slice of tranquility for those seeking rest and rejuvenation.",
    quoteB: "Designed for peaceful retreats and intimate getaways.",
    image: "/sites/found-formed/images/project-lake.jpg",
    imageAlt: "Modern lake house lit from within at night",
    cardAspect: "aspect-square",
    gallery: [
      {
        src: "/sites/found-formed/images/detail-lake-1.jpg",
        alt: "Lake Estate framed by trees and mirrored in still water",
      },
      {
        src: "/sites/found-formed/images/detail-lake-2.jpg",
        alt: "Warm living room with a fireplace facing the lake",
      },
      {
        src: "/sites/found-formed/images/detail-lake-3.jpg",
        alt: "Timber facade and deck overlooking the water",
      },
      {
        src: "/sites/found-formed/images/about-hero.jpg",
        alt: "Lakeside living room with a fireplace and mountain view",
      },
    ],
  },
  {
    slug: "villa-248",
    title: "Villa 248",
    subtitle: "Industrial Luxury in the Heart of the Jungle",
    categories: ["Architecture", "Interior Design", "Furniture"],
    location: "Puerto Rico",
    year: "2022",
    description:
      "Hidden within a lush jungle oasis, Villa 248 redefines luxury with its bold industrial design and seamless integration with nature. Every detail of Villa 248 is crafted for indulgence and comfort, from its open-concept living spaces and high ceilings to its bespoke furnishings and modern amenities.",
    quoteA: "Blur the boundaries between the concrete and jungle.",
    quoteB:
      "Unparalleled escape where modern sophistication meets tropical serenity.",
    image: "/sites/found-formed/images/project-villa248.jpg",
    imageAlt: "Glass and concrete villa glowing among palms at dusk",
    cardAspect: "aspect-[16/9]",
    gallery: [
      {
        src: "/sites/found-formed/images/news-villa248.jpg",
        alt: "Ocean-view terrace framed by tropical planting",
      },
      {
        src: "/sites/found-formed/images/detail-villa248-1.jpg",
        alt: "Concrete living space opening to the jungle",
      },
      {
        src: "/sites/found-formed/images/detail-villa-1.jpg",
        alt: "Open-plan lounge with warm timber and stone",
      },
      {
        src: "/sites/found-formed/images/hero.jpg",
        alt: "Sunlit living room with a curved sofa and garden beyond",
      },
    ],
  },
  {
    slug: "the-communion",
    title: "The Communion",
    subtitle: "Perfect Balance between Urban and Scandinavian Warmth",
    categories: ["Architecture"],
    location: "Copenhagen, Denmark",
    year: "2021",
    description:
      "Located in the heart of Copenhagen, The Communion is an industrial-inspired communal space designed to foster connection, creativity, and collaboration. With its raw concrete walls, exposed steel beams, and minimalist aesthetic, the venue strikes a perfect balance between urban edge and Scandinavian warmth.",
    quoteA:
      "The Communion serves as a dynamic hub where the city’s vibrant energy converges.",
    quoteB: "Perfect balance between urban edge and Scandinavian warmth.",
    image: "/sites/found-formed/images/project-communion.jpg",
    imageAlt: "Sculptural community building with raw concrete arches",
    cardAspect: "aspect-square",
    gallery: [
      {
        src: "/sites/found-formed/images/detail-communion-1.jpg",
        alt: "Concrete hall with arches and communal tables",
      },
      {
        src: "/sites/found-formed/images/detail-communion-2.jpg",
        alt: "Minimal concrete interior with soft Scandinavian light",
      },
      {
        src: "/sites/found-formed/images/detail-communion-3.jpg",
        alt: "The Communion exterior at dusk",
      },
      {
        src: "/sites/found-formed/images/detail-communion-4.jpg",
        alt: "Communal table beneath a skylight",
      },
    ],
  },
  {
    slug: "paradiso-house",
    title: "Paradiso House",
    subtitle: "Blending Industrial Design with Coastal Serenity",
    categories: ["Architecture", "Interior Design"],
    location: "Rio de Janeiro, Brazil",
    year: "2021",
    description:
      "Set against the backdrop of pristine ocean views, Paradiso Villa is a luxurious retreat that blends industrial design with coastal serenity. Inside, the villa offers spacious, open-plan living areas, modern furnishings, and state-of-the-art amenities, ensuring ultimate comfort.",
    quoteA:
      "Contemporary luxury and the tranquility of beachfront living.",
    quoteB: "Blending industrial design with coastal serenity.",
    image: "/sites/found-formed/images/project-paradiso.jpg",
    imageAlt: "Coastal villa terrace looking over the ocean",
    cardAspect: "aspect-[16/9]",
    gallery: [
      {
        src: "/sites/found-formed/images/detail-paradiso-1.jpg",
        alt: "Paradiso House opening onto a palm-lined beach",
      },
      {
        src: "/sites/found-formed/images/detail-paradiso-2.jpg",
        alt: "Open living pavilion with ocean views",
      },
      {
        src: "/sites/found-formed/images/detail-paradiso-3.jpg",
        alt: "Concrete and timber villa beside the sea",
      },
    ],
  },
];

export const projectsBySlug = new Map(
  projects.map((project) => [project.slug, project]),
);

export type ArticleBlock = {
  type: "h2" | "h3" | "p" | "quote";
  text: string;
};

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  hero: string;
  heroAlt: string;
  cardAspect: string;
  blocks: ArticleBlock[];
};

export const articles: Article[] = [
  {
    slug: "meet-anthoni-the-visionary-behind-found-formed",
    title: "Meet Anthoni: The Visionary Behind Found + Formed",
    category: "Studio",
    date: "Apr 2, 2024",
    readTime: "4 Min Read",
    excerpt:
      "At the helm of Found + Formed stands Anthoni, a principal architect known for a bold vision and a meticulous approach to spaces.",
    hero: "/sites/found-formed/images/news-anthoni.jpg",
    heroAlt: "Portrait of Anthoni, principal architect at Found + Formed",
    cardAspect: "aspect-[3/4]",
    blocks: [
      {
        type: "p",
        text: "At the helm of Found + Formed, an innovative architecture and design studio, stands Anthoni, a principal architect known for his bold vision and meticulous approach to creating spaces that seamlessly blend functionality with artistry. With years of experience and a portfolio that spans residential, commercial, and experimental projects, Anthoni has carved a niche for himself as a pioneer in contemporary architecture.",
      },
      { type: "h2", text: "A Passion for Form and Purpose" },
      {
        type: "p",
        text: "Anthoni’s architectural philosophy centers on the concept of form meeting purpose. For him, every project is more than just a structure—it’s a story told through shapes, textures, and materials. Whether it’s a sleek urban residence or a serene retreat in nature, Anthoni’s designs reflect a deep respect for the surrounding environment and the people who will inhabit the space.",
      },
      { type: "h2", text: "Innovating with Found + Formed" },
      {
        type: "p",
        text: "Under his leadership, Found + Formed has grown into a studio celebrated for its cutting-edge designs and holistic approach to architecture. Anthoni and his team are known for pushing boundaries, often experimenting with sustainable materials, advanced technologies, and unconventional forms to craft unique, meaningful spaces.",
      },
      { type: "h2", text: "A Thought Leader in Design" },
      {
        type: "p",
        text: "Beyond his architectural work, Anthoni is a respected voice in the design community. He regularly contributes to design panels, lectures, and publications, sharing insights on topics ranging from sustainable design practices to the evolution of urban living. His ability to merge creative vision with technical precision has earned him accolades and a devoted following.",
      },
      { type: "h2", text: "A Glimpse Into the Future" },
      {
        type: "p",
        text: "For Anthoni, the future of architecture lies in creating adaptable, human-centric spaces that prioritize both innovation and harmony. Through Found + Formed, he continues to redefine what it means to design with purpose, proving that great architecture isn’t just built—it’s thoughtfully formed and deeply felt.",
      },
      {
        type: "p",
        text: "With Anthoni at the helm, Found + Formed is not just a studio—it’s a movement, shaping a more inspired and intentional world one project at a time.",
      },
    ],
  },
  {
    slug: "top-3-architecture-bureau-in-germany",
    title: "Found + Formed Nominated as Top 3 Architecture Bureau in Germany",
    category: "Award",
    date: "Jan 5, 2024",
    readTime: "3 Min Read",
    excerpt:
      "Found + Formed has been recognized as one of the Top 3 Architectural Firms in Germany, cementing its position as a leader in contemporary design.",
    hero: "/sites/found-formed/images/news-award.jpg",
    heroAlt: "Hand holding a glass sphere against a dark background",
    cardAspect: "aspect-[3/4]",
    blocks: [
      {
        type: "p",
        text: "In a monumental achievement, Found + Formed has been recognized as one of the Top 3 Architectural Firms in Germany, cementing its position as a leader in the world of contemporary design. Known for its avant-garde approach and commitment to innovation, the firm continues to captivate the architectural landscape with its groundbreaking projects.",
      },
      { type: "h2", text: "A Vision Rooted in Form and Function" },
      {
        type: "p",
        text: "Founded by principal architect Anthoni, Found + Formed operates on the philosophy that architecture is more than structures—it’s an art form that shapes how people experience space. The studio’s portfolio spans residential, commercial, and cultural projects, each meticulously designed to merge form with purpose while respecting the natural and urban environments in which they exist.",
      },
      { type: "h2", text: "The Journey to Recognition" },
      {
        type: "p",
        text: "Achieving this top-tier status in Germany’s competitive architecture scene is no small feat. Found + Formed’s ascent is driven by a fearless approach to design, blending bold aesthetics with sustainable practices and cutting-edge technology. Their projects resonate with clients and critics alike, praised for their ability to challenge conventions while remaining profoundly functional and human-centered.",
      },
      { type: "h2", text: "Looking Ahead" },
      {
        type: "p",
        text: "With this accolade, Found + Formed is poised to expand its influence both within Germany and internationally. Their ongoing and upcoming projects promise to further redefine the relationship between people, space, and the built environment.",
      },
      {
        type: "p",
        text: "As Found + Formed continues to shape the future of architecture, its recognition as a top firm is more than an honor—it’s a declaration of its commitment to transforming the ordinary into the extraordinary.",
      },
    ],
  },
  {
    slug: "latest-commercial-design-by-found-formed",
    title: "Latest Commercial Design by Found + Formed",
    category: "News",
    date: "Dec 23, 2023",
    readTime: "4 Min Read",
    excerpt:
      "The Communion, a striking communal space in Copenhagen, exemplifies the studio’s ethos of crafting environments where people and purpose converge.",
    hero: "/sites/found-formed/images/news-commercial.jpg",
    heroAlt: "Contemporary commercial building at dusk",
    cardAspect: "aspect-[4/3]",
    blocks: [
      {
        type: "p",
        text: "Renowned architecture and design studio Found + Formed has once again pushed the boundaries of innovative design with the unveiling of The Communion, a striking communal space located in the heart of Copenhagen. This latest project exemplifies the studio’s ethos of crafting environments where people and purpose converge.",
      },
      { type: "h2", text: "A Bold Vision of Connection" },
      {
        type: "p",
        text: "The Communion redefines what it means to create a shared space in an urban context. Nestled amidst the vibrant streets of Copenhagen, it is designed to foster creativity, collaboration, and a sense of belonging. With its industrial-inspired aesthetic and warm Scandinavian undertones, the space is both dynamic and inviting.",
      },
      {
        type: "quote",
        text: "Principal architect Anthoni described The Communion as “a place where architecture meets humanity. Every element is designed to encourage interaction and inspire.”",
      },
      { type: "h2", text: "A Tribute to Copenhagen" },
      {
        type: "p",
        text: "Inspired by Copenhagen’s reputation as a hub of design and community living, The Communion seamlessly integrates with its urban surroundings. Its exterior mirrors the industrial heritage of the city, while the interior reflects a forward-thinking approach that embraces sustainability and adaptability.",
      },
      { type: "h2", text: "Shaping the Future of Shared Spaces" },
      {
        type: "p",
        text: "The Communion is more than just a physical space—it’s a concept. Found + Formed has envisioned it as a model for future communal environments, proving that design can catalyze meaningful human connections.",
      },
      {
        type: "quote",
        text: "“This project is a reflection of our belief that architecture is not just about creating structures but about shaping experiences,” Anthoni shared during the grand opening event.",
      },
      { type: "h2", text: "An Invitation to Gather" },
      {
        type: "p",
        text: "As Copenhagen’s newest creative and social hub, The Communion promises to be a magnet for thinkers, makers, and dreamers. Whether you’re attending a cultural event, brainstorming a new idea, or simply enjoying a cup of coffee, The Communion invites everyone to connect, collaborate, and create.",
      },
      {
        type: "p",
        text: "With The Communion, Found + Formed has once again demonstrated why it stands at the forefront of contemporary architecture, offering spaces that don’t just exist but thrive as extensions of the people who inhabit them.",
      },
    ],
  },
  {
    slug: "how-we-developed-our-work-culture",
    title: "How We Developed Our Work Culture",
    category: "Studio",
    date: "Nov 10, 2023",
    readTime: "5 Min Read",
    excerpt:
      "At the core of Found + Formed lies an ethos that transcends creativity: a carefully nurtured work culture that drives innovation and excellence.",
    hero: "/sites/found-formed/images/news-culture.jpg",
    heroAlt: "The Found + Formed team gathered around a table",
    cardAspect: "aspect-[16/9]",
    blocks: [
      {
        type: "p",
        text: "At the core of Found + Formed, one of today’s leading architecture and design studios, lies an ethos that transcends mere creativity: a carefully nurtured work culture that drives innovation, collaboration, and excellence. Known for their bold projects and forward-thinking designs, Found + Formed attributes much of their success to the unique environment they’ve built behind the scenes.",
      },
      { type: "h2", text: "The Foundation: A Culture of Purpose" },
      {
        type: "p",
        text: "When principal architect Anthoni founded Found + Formed, he envisioned more than just an architecture studio—he sought to create a community where design professionals could thrive, push boundaries, and realize their fullest potential.",
      },
      {
        type: "quote",
        text: "“Our goal has always been to combine creativity with intention,” Anthoni explains. “We wanted our team to feel empowered to create designs that are not only beautiful but deeply impactful.”",
      },
      {
        type: "p",
        text: "This foundation of purpose informs every aspect of Found + Formed’s work culture, from how teams collaborate to the way projects are approached.",
      },
      { type: "h2", text: "Key Pillars of Their Work Culture" },
      { type: "h3", text: "Collaboration at the Core" },
      {
        type: "p",
        text: "At Found + Formed, collaboration is more than a buzzword—it’s a way of life. The studio emphasizes a flat hierarchy, where every voice, from interns to senior architects, is heard and valued. Regular brainstorming sessions and open forums encourage the free flow of ideas, ensuring that every project benefits from a diversity of perspectives.",
      },
      { type: "h3", text: "Fostering Creative Freedom" },
      {
        type: "p",
        text: "Designers at Found + Formed are given room to experiment, explore, and innovate. Rather than adhering to rigid formulas, the studio encourages its team to think outside the box, often resulting in groundbreaking designs like The Communion in Copenhagen or Haus am Horizont.",
      },
      { type: "h3", text: "Commitment to Lifelong Learning" },
      {
        type: "p",
        text: "Found + Formed invests heavily in the professional growth of its team. Regular workshops, access to cutting-edge technology, and opportunities to collaborate with industry leaders ensure that their architects and designers remain at the forefront of the field.",
      },
      { type: "h3", text: "Work-Life Harmony" },
      {
        type: "p",
        text: "Recognizing the demands of the architecture profession, Found + Formed prioritizes work-life balance. Flexible schedules, wellness initiatives, and a supportive environment ensure that employees remain motivated and fulfilled both professionally and personally.",
      },
      { type: "h3", text: "Sustainability as a Shared Value" },
      {
        type: "p",
        text: "Sustainability isn’t just a design principle—it’s a cornerstone of Found + Formed’s culture. The team is encouraged to integrate eco-conscious practices into their work, from material selection to energy-efficient processes, aligning with the studio’s commitment to creating a better future through design.",
      },
      {
        type: "h2",
        text: "The Result: A Thriving Team and Visionary Work",
      },
      {
        type: "p",
        text: "The work culture at Found + Formed has not only fostered a thriving, motivated team but has also directly influenced the success of their projects. By creating an environment where collaboration, creativity, and purpose thrive, the studio consistently delivers designs that resonate with clients and the community.",
      },
      { type: "h2", text: "Looking Ahead" },
      {
        type: "p",
        text: "As Found + Formed continues to expand its influence in the architecture world, its work culture remains a beacon for others in the industry. The studio’s approach proves that great design is not just about talent but about cultivating an environment where that talent can flourish.",
      },
      {
        type: "quote",
        text: "“We believe that when people feel inspired, supported, and valued, they create extraordinary things,” Anthoni reflects. “That’s the secret to Found + Formed’s success.”",
      },
    ],
  },
  {
    slug: "villa-248-nominated-as-villa-of-the-year",
    title: "Villa 248 Nominated as Villa of the Year",
    category: "Award",
    date: "Sep 9, 2023",
    readTime: "3 Min Read",
    excerpt:
      "Villa 248 has captured the attention of design enthusiasts worldwide, earning a prestigious nomination as Villa of the Year.",
    hero: "/sites/found-formed/images/news-villa248.jpg",
    heroAlt: "Ocean-view terrace framed by tropical planting",
    cardAspect: "aspect-[16/9]",
    blocks: [
      {
        type: "p",
        text: "Nestled deep within a lush tropical jungle, Villa 248 has captured the attention of design enthusiasts and travelers worldwide, earning a prestigious nomination as Villa of the Year. A masterpiece by the celebrated architecture studio Found + Formed, this luxurious retreat represents the perfect harmony of industrial boldness and natural serenity.",
      },
      { type: "h2", text: "A Design Like No Other" },
      {
        type: "p",
        text: "Villa 248 stands as a testament to Found + Formed’s ability to redefine the boundaries of architectural design. Its industrial aesthetic, characterized by raw concrete walls, exposed steel beams, and expansive glass panels, creates a striking contrast with the vibrant greenery of its jungle surroundings.",
      },
      {
        type: "p",
        text: "The villa’s open-concept layout blurs the line between indoor and outdoor living, with floor-to-ceiling windows and seamless transitions to its lush exterior. Every detail, from the bespoke furnishings to the earthy color palette, reflects the studio’s commitment to creating spaces that are both functional and inspiring.",
      },
      { type: "h2", text: "Features That Set Villa 248 Apart" },
      {
        type: "p",
        text: "A closer look at the details that make the retreat exceptional.",
      },
      { type: "h3", text: "Infinity Pool with Jungle Views" },
      {
        type: "p",
        text: "A sleek, modern infinity pool sits at the heart of the villa, offering guests unparalleled views of the surrounding jungle. The poolside lounging areas provide the perfect space for relaxation and immersion in nature.",
      },
      { type: "h3", text: "Sustainable Luxury" },
      {
        type: "p",
        text: "Villa 248 incorporates eco-conscious design elements, including locally sourced materials and energy-efficient systems, aligning with Found + Formed’s philosophy of sustainability.",
      },
      { type: "h3", text: "Immersive Living Spaces" },
      {
        type: "p",
        text: "From spacious living areas to intimate corners, every part of the villa is designed to foster connection while celebrating the beauty of its environment. A sunken living room, open dining spaces, and an outdoor shower are just a few of the unique features that make this villa exceptional.",
      },
      { type: "h2", text: "Recognition on the Global Stage" },
      {
        type: "p",
        text: "The Villa of the Year nomination highlights Villa 248’s innovative design and cultural impact. The award celebrates properties that combine architectural excellence, sustainability, and an unforgettable guest experience—all of which Villa 248 delivers with effortless elegance.",
      },
      {
        type: "quote",
        text: "“We wanted Villa 248 to feel like an escape from the world while still being connected to it,” said Anthoni, principal architect at Found + Formed. “This nomination is a reflection of the team’s dedication to creating something truly special.”",
      },
      { type: "h2", text: "A New Benchmark for Villas" },
      {
        type: "p",
        text: "Villa 248 has set a new standard for luxury accommodations, offering guests not just a place to stay but a transformative experience that marries design, nature, and comfort. The nomination as Villa of the Year underscores its significance in the global architectural and hospitality landscape.",
      },
      { type: "h2", text: "A Must-Visit Destination" },
      {
        type: "p",
        text: "Whether seeking a peaceful retreat or a design lover’s dream escape, Villa 248 is more than just a villa—it’s a work of art. With this nomination, it solidifies its status as a destination that redefines luxury living in the most breathtaking way.",
      },
      {
        type: "p",
        text: "As the world awaits the announcement of Villa of the Year, one thing is certain: Villa 248 is already a winner in the hearts of those who have experienced its magic.",
      },
    ],
  },
];

export const articlesBySlug = new Map(
  articles.map((article) => [article.slug, article]),
);
