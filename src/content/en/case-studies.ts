/**
 * Case studies, testimonials and the Results page — English copy.
 * Data (exact testimonials, image slots, privacy flags) lives in src/content/case-studies.ts.
 *
 * Rules: only facts supplied by CnT AI. Anonymised clients (both Skopje real
 * estate agencies and the Skopje car dealership) are described ONLY by industry,
 * city and the owner's first name — in text, alt text and metadata alike.
 */
import type { CaseId } from '../case-studies';

export interface CaseDeliverable {
  id: string;
  title: string;
  text: string;
  features: string[];
  /** Media slot ids (see case-studies.ts) shown next to this deliverable. */
  media: string[];
  /** Testimonial excerpt key shown next to this deliverable. */
  quote?: string;
}
export interface CaseResult {
  value?: string;
  label: string;
}
export interface CaseCopy {
  /** Public identification, e.g. 'Real estate agency · Skopje, North Macedonia'. */
  identity: string;
  /** Short client label for cards, e.g. 'Real estate agency, Skopje'. */
  client: string;
  owner: string;
  ownerRole: string;
  /** Short "what we built" tag. */
  tag: string;
  title: string;
  cardTitle: string;
  summary: string;
  meta: { title: string; description: string };
  /** Headline figure for preview tiles. */
  headline: { value: string; label: string };
  problem: { text: string; points: string[] };
  why: string;
  deliverables: CaseDeliverable[];
  how: string[];
  results: { title: string; items: CaseResult[] }[];
  resultsNote?: string;
  /** Before → after figures (review growth). */
  comparison?: {
    label: string;
    before: { value: string; label: string };
    after: { value: string; label: string };
    period?: string;
  };
  /** Per media slot: what it shows (placeholder label), alt text and optional caption. */
  media: Record<string, { label: string; alt: string; caption?: string }>;
  videos?: Record<string, { title: string }>;
  /** Translated testimonial (non-English pages only). The English original is always kept alongside. */
  translation?: { full: string; excerpts: Record<string, string>; attribution: string };
}

const items: Record<CaseId, CaseCopy> = {
  // ── 1 ────────────────────────────────────────────────────────────────────
  'real-estate-operations': {
    identity: 'Real estate agency · Skopje, North Macedonia',
    client: 'Real estate agency, Skopje',
    owner: 'Aleksandar',
    ownerRole: 'Owner',
    tag: 'Custom dashboard + AI chatbot',
    title: 'A custom team dashboard and a 24/7 AI chatbot for a fast-moving real estate agency',
    cardTitle: 'Custom team dashboard + AI website chatbot',
    summary:
      'A busy agency was running its team through scattered messages. We built a custom task dashboard with a separate login for every agent — and an AI chatbot that answers website visitors around the clock and captures their details.',
    meta: {
      title: 'Case Study: Custom Team Dashboard & AI Chatbot for a Real Estate Agency',
      description:
        'How CnT AI built a custom task-management dashboard and a 24/7 AI website chatbot for a real estate agency in Skopje — in the owner’s own words.',
    },
    headline: { value: 'Custom dashboard', label: 'plus a 24/7 AI website chatbot' },
    problem: {
      text: 'The agency had a lot of daily work spread across a busy team, and it was becoming increasingly difficult for the owner to keep track of who was responsible for what.',
      points: [
        'Tasks were getting lost in messages.',
        'Employees had no central place to track their own responsibilities.',
        'The owner needed a better way to manage the whole team’s workload.',
        'Website enquiries and potential clients needed better handling too.',
      ],
    },
    why: 'In real estate, things move fast. When a task only exists in a chat thread, nobody can see whether it has been done — so the work depends on someone remembering. And a website visitor whose question goes unanswered can simply contact another agency instead.',
    deliverables: [
      {
        id: 'dashboard',
        title: 'A custom-built task management dashboard',
        text: 'An application developed specifically for the agency’s own internal workflow — so responsibilities are assigned and tracked in one organised place instead of scattered messages.',
        features: [
          'A central dashboard where the owner assigns individual tasks',
          'A separate login for every employee',
          'Employees see only their own assigned tasks',
          'Employees report whether a task is in progress or completed',
          'Notes and updates are left directly on the task',
          'The owner manages and monitors the team’s workload from one place',
          'A standard form where call-centre staff record what each client is looking for',
        ],
        media: ['dashboard', 'intake', 'employee'],
        quote: 'dashboard',
      },
      {
        id: 'chatbot',
        title: 'An AI chatbot for the agency’s website',
        text: 'A website assistant that handles the questions potential clients ask again and again — at any hour — and makes sure interested visitors leave their details.',
        features: [
          'Answers customer questions around the clock',
          'Provides information to potential clients',
          'Handles repetitive enquiries',
          'Captures potential customers’ details',
          'Helps generate qualified leads that might otherwise have been missed',
        ],
        media: ['chatbot'],
        quote: 'chatbot',
      },
    ],
    how: [
      'The owner creates a task in the dashboard and assigns it to an agent.',
      'The agent logs in and sees only their own workload.',
      'As the work moves on, the agent marks it in progress or completed and leaves notes.',
      'The owner follows every task across the team from one central place.',
      'On the website, the AI chatbot answers visitors’ questions and captures potential clients’ details — day and night.',
    ],
    results: [
      {
        title: 'What changed',
        items: [
          { label: 'Task assignment and tracking moved out of scattered messages into one central dashboard.' },
          { label: 'Every agent has their own login and a clear view of their own workload.' },
          { label: 'The owner monitors the whole team’s progress from one place.' },
          { label: 'Client questions on the website are answered 24/7.' },
          { label: 'The owner reports “a ton of qualified leads” the agency would otherwise have missed.' },
        ],
      },
    ],
    media: {
      dashboard: {
        label: 'Main task-management dashboard',
        alt: 'Screenshot of the custom task-management dashboard CnT AI built for a real estate agency in Skopje',
        caption: 'The owner’s central dashboard: assign tasks and follow the whole team’s workload. Name blurred for privacy.',
      },
      intake: {
        label: 'The client form for call-centre staff',
        alt: 'Screenshot of the client form in the agency’s custom application, with questions about move-in date, rental period and who will live in the property',
        caption: 'The client form for call-centre staff: move-in date, rental period and who will live there.',
      },
      employee: {
        label: 'An employee’s personal task view',
        alt: 'Screenshot of an employee’s personal view in the dashboard, showing only their own assigned tasks',
        caption: 'Each agent sees only their own tasks, updates the status and leaves notes.',
      },
      chatbot: {
        label: 'The website AI chatbot',
        alt: 'The AI chatbot on a Skopje real estate agency’s website answering a visitor’s question',
        caption: 'The AI chatbot answers client questions around the clock and captures their details.',
      },
    },
  },

  // ── 2 ────────────────────────────────────────────────────────────────────
  'car-dealership-video': {
    identity: 'Car dealership · Skopje, North Macedonia',
    client: 'Car dealership, Skopje',
    owner: 'Svetlana',
    ownerRole: 'Owner',
    tag: 'AI video production',
    title: 'AI video production that saves a car dealership at least 20 hours every month',
    cardTitle: 'AI-powered video production & editing',
    summary:
      'The dealership was making and editing its own videos — slowly, and without the impact it wanted. We took over production and editing with more creative, AI-enhanced content.',
    meta: {
      title: 'Case Study: AI Video Production for a Car Dealership in Skopje',
      description:
        'How AI-powered video production and editing saved a Skopje car dealership at least 20 hours every month — with more creative content that reaches a much larger audience.',
    },
    headline: { value: '20+ h', label: 'saved every month on video editing' },
    problem: {
      text: 'The dealership created and edited its own marketing videos.',
      points: [
        'Producing and editing in-house took considerable time and effort.',
        'The finished videos weren’t as creative or visually impressive as they could have been.',
        'They needed better content without spending so much of their own time producing it.',
      ],
    },
    why: 'For a dealership, video is how the cars get seen. But every hour spent editing is an hour not spent with customers — and if the result still looks ordinary, all that effort doesn’t turn into reach.',
    deliverables: [
      {
        id: 'video',
        title: 'AI-powered video production and creative editing',
        text: 'We took over the video work — new creative concepts, AI-enhanced visuals and polished editing — so the dealership gets stronger content without making it themselves.',
        features: [
          'Much more creative concepts',
          'Significantly improved visual presentation',
          'AI-enhanced visuals',
          'More engaging, polished content',
          'Better overall production quality',
          'The editing workload taken off the company’s hands',
        ],
        media: ['still', 'frame1', 'frame2', 'frame3'],
      },
    ],
    how: [
      'We develop a more creative concept for each video.',
      'We produce it with AI-enhanced visuals.',
      'We handle all of the editing.',
      'The dealership receives finished, polished videos — without spending its own hours on them.',
    ],
    results: [
      {
        title: 'What changed',
        items: [
          { value: '20+ h', label: 'At least 20 hours saved every month — no longer spent editing videos internally.' },
          { label: 'More creative, visually impressive content.' },
          { label: 'A substantially larger audience reached, thanks to the improved video quality.' },
        ],
      },
    ],
    media: {
      still: {
        label: 'A strong still from one of the AI-produced videos',
        alt: 'Still frame from an AI-produced promotional video made for a car dealership in Skopje',
        caption: 'A still from one of the AI-produced videos. Branding removed for client privacy.',
      },
      frame1: { label: 'Video thumbnail or frame', alt: 'Frame from an AI-produced car dealership video' },
      frame2: { label: 'Video thumbnail or frame', alt: 'Another frame from an AI-produced car dealership video' },
      frame3: { label: 'Video thumbnail or frame (optional)', alt: 'Frame from a further AI-produced car dealership video' },
    },
    videos: {
      video1: { title: 'AI-produced video for a car dealership — example 1' },
      video2: { title: 'AI-produced video for a car dealership — example 2' },
      video3: { title: 'AI-produced video for a car dealership — example 3' },
    },
  },

  // ── 3 ────────────────────────────────────────────────────────────────────
  'powerhouse-gym': {
    identity: 'Powerhouse Gym · Detroit, Michigan, USA',
    client: 'Powerhouse Gym, Detroit',
    owner: 'Norman',
    ownerRole: 'Owner',
    tag: 'Google review automation',
    title: 'From forty-something Google reviews to 300+ five-star reviews',
    cardTitle: 'Automated Google review growth',
    summary:
      'Powerhouse Gym in Detroit had roughly 40-something Google reviews. Our review-request automation made asking for feedback consistent — without the owner or staff having to ask anyone manually.',
    meta: {
      title: 'Case Study: Powerhouse Gym Detroit — From ~40 to 300+ Google Reviews',
      description:
        'How automated review requests took Powerhouse Gym in Detroit from roughly 40-something Google reviews to over 300 five-star reviews — and onto the first page of Google for gyms in Detroit.',
    },
    headline: { value: '~40+ → 300+', label: 'Google reviews' },
    problem: {
      text: 'Before working with CnT AI, Powerhouse Gym had roughly 40-something Google reviews.',
      points: [
        'There was no consistent way to collect customer feedback.',
        'Asking for reviews was left to the owner and staff.',
        'The gym wanted a stronger online reputation.',
      ],
    },
    why: 'When people search for a gym, the number of reviews is one of the first things they compare. A gym with a few dozen reviews can look less established than one with hundreds — even when the training and the facilities are just as good.',
    deliverables: [
      {
        id: 'reviews',
        title: 'Automated Google review generation',
        text: 'We implemented our review-request automation system, so customer feedback is requested consistently — without the owner or employees having to manually ask everyone.',
        features: [
          'Every customer is asked for honest feedback — consistently, not just when someone remembers',
          'A direct link makes leaving a Google review quick and easy',
          'Runs in the background, with no extra work for the owner or staff',
          'Genuine reviews only — no fake reviews, incentives or review gating',
        ],
        media: ['before', 'after'],
      },
    ],
    how: [
      'A customer completes their visit.',
      'The system automatically sends a short request for feedback, with a direct link to the gym’s Google review page.',
      'Customers who want to leave a review can do it in seconds.',
      'It happens for every customer, every time — without anyone on the team having to ask.',
    ],
    results: [
      {
        title: 'What changed',
        items: [
          { value: '300+', label: 'From roughly 40-something Google reviews to over 300 — including 300+ five-star reviews.' },
          { value: '260+', label: 'Five-star Google reviews collected in a little over four months.' },
          { label: 'Reached the first page of Google results for gyms in Detroit.' },
          { label: 'The owner reports that new members regularly mention the gym’s reviews.' },
        ],
      },
    ],
    resultsNote:
      'Results reported for this client. Google rankings depend on many factors and every business is different — we never guarantee a number of reviews or a ranking position.',
    comparison: {
      label: 'Google reviews',
      before: { value: '~40+', label: 'reviews before CnT AI' },
      after: { value: '300+', label: 'five-star reviews now' },
      period: '260+ five-star reviews in a little over four months',
    },
    media: {
      before: {
        label: 'Google review profile — before',
        alt: 'Powerhouse Gym’s Google listing before review automation: 47 reviews, 3.2 average rating',
        caption: 'Before: 47 Google reviews.',
      },
      after: {
        label: 'Google review profile — now (300+)',
        alt: 'The same Google listing now: 302 reviews, 4.0 average rating',
        caption: 'Now: 302 Google reviews.',
      },
      photo: { label: 'Photo of the gym or its branding (optional)', alt: 'Powerhouse Gym in Detroit, Michigan' },
    },
  },

  // ── 4 ────────────────────────────────────────────────────────────────────
  'renasanz-salon': {
    identity: 'Renasanz Salon · Berlin, Germany',
    client: 'Renasanz Salon, Berlin',
    owner: 'Andreas',
    ownerRole: 'Salon owner',
    tag: 'AI booking assistant + review growth',
    title: 'Replies within seconds, automatic bookings — and 600+ five-star reviews',
    cardTitle: 'AI customer communication + Google review growth',
    summary:
      'The team was busy with clients and couldn’t answer every message quickly, so bookings were slipping away. We added an AI assistant that replies within seconds and books appointments — and a review strategy that took the salon from about 400 to over 600 five-star reviews.',
    meta: {
      title: 'Case Study: Renasanz Salon Berlin — AI Booking Assistant & Review Growth',
      description:
        'How Renasanz Salon in Berlin answers enquiries within seconds, books appointments automatically and grew from about 400 to over 600 five-star Google reviews in about three months.',
    },
    headline: { value: '~400 → 600+', label: 'five-star Google reviews in about three months' },
    problem: {
      text: 'The salon was receiving too many incoming enquiries to handle manually.',
      points: [
        'Staff were busy working with clients and doing hair, so they couldn’t reply to every message quickly.',
        'Potential customers were left waiting for replies.',
        'The salon was missing booking opportunities.',
        'At the same time, it wanted to strengthen its online reputation.',
      ],
    },
    why: 'Someone asking about an appointment usually wants an answer now — if the reply comes hours later, they may already have booked somewhere else. And for a salon, reviews are what new clients read before they ever walk in.',
    deliverables: [
      {
        id: 'chatbot',
        title: 'AI-powered customer communication and automatic booking',
        text: 'An AI system that handles incoming conversations while the team focuses on their clients — so potential bookings aren’t lost just because nobody had time to reply.',
        features: [
          'Responds automatically to incoming enquiries within seconds',
          'Answers customer questions',
          'Provides information about the salon',
          'Helps customers with reservations',
          'Books appointments automatically',
          'Handles conversations while employees focus on their clients',
        ],
        media: ['chatbot', 'booking'],
        quote: 'chatbot',
      },
      {
        id: 'reviews',
        title: 'Google review growth automation',
        text: 'We implemented our review-generation strategy to make asking for genuine customer reviews a consistent process.',
        features: [
          'Every client is asked for honest feedback, consistently',
          'A quick, direct route to leaving a Google review',
          'Genuine reviews only — no fake reviews, incentives or review gating',
        ],
        media: ['before', 'after'],
        quote: 'reviews',
      },
    ],
    how: [
      'A message comes in — the AI replies within seconds.',
      'It answers the customer’s questions and gives information about the salon.',
      'When the customer is ready, it books the appointment automatically.',
      'Separately, the review system asks clients for honest feedback — consistently.',
    ],
    results: [
      {
        title: 'AI customer communication',
        items: [
          { value: 'Seconds', label: 'Automatic responses to incoming enquiries within seconds.' },
          { label: 'Customer questions answered automatically.' },
          { label: 'Appointments booked automatically.' },
        ],
      },
      {
        title: 'Google review growth',
        items: [
          { value: '~400', label: 'Started at approximately 400 reviews.' },
          { value: '600+', label: 'Reached over 600 five-star reviews.' },
          { value: '~3 months', label: 'Achieved in approximately three months.' },
        ],
      },
    ],
    resultsNote:
      'Results reported for this client. Every business is different — we never guarantee a number of reviews.',
    comparison: {
      label: 'Google reviews',
      before: { value: '~400', label: 'reviews at the start' },
      after: { value: '600+', label: 'five-star reviews' },
      period: 'in about three months',
    },
    media: {
      chatbot: {
        label: 'AI chatbot conversation',
        alt: 'Screenshot of Renasanz Salon’s AI assistant replying to a customer enquiry',
        caption: 'The AI replies within seconds and answers client questions.',
      },
      booking: {
        label: 'Reservation / booking process',
        alt: 'Screenshot of an appointment being booked automatically through Renasanz Salon’s AI assistant',
        caption: 'Appointments are booked automatically.',
      },
      before: {
        label: 'Google review profile — before (~400)',
        alt: 'Screenshot of Renasanz Salon Berlin’s Google review profile at around 400 reviews',
        caption: 'Before: approximately 400 reviews.',
      },
      after: {
        label: 'Google review profile — after (600+)',
        alt: 'Screenshot of Renasanz Salon Berlin’s Google review profile with over 600 five-star reviews',
        caption: 'After: 600+ five-star reviews, in about three months.',
      },
      photo: { label: 'Photo of the salon (optional)', alt: 'Renasanz Salon in Berlin' },
    },
  },

  // ── 5 ────────────────────────────────────────────────────────────────────
  'real-estate-website': {
    identity: 'Real estate agency · Skopje, North Macedonia',
    client: 'Real estate agency, Skopje',
    owner: 'Dejan',
    ownerRole: 'Owner',
    tag: 'New website + AI booking chatbot',
    title: 'A modern website with a built-in AI chatbot that books consultations',
    cardTitle: 'Website redesign + AI booking chatbot',
    summary:
      'The agency’s old website felt outdated. We designed and built a modern, professional site with an integrated AI chatbot that answers questions instantly, books consultations and captures enquiries.',
    meta: {
      title: 'Case Study: Website Redesign & AI Booking Chatbot for a Skopje Real Estate Agency',
      description:
        'How a modern new website with a built-in AI chatbot helped a real estate agency in Skopje elevate its brand, answer clients instantly and book consultations automatically.',
    },
    headline: { value: 'New website', label: 'with an AI chatbot that books consultations' },
    problem: {
      text: 'The agency’s previous website was outdated and didn’t represent the business as professionally as it should have.',
      points: [
        'The business needed a much more modern online presence.',
        'Potential clients needed an easier way to get information.',
        'Booking a consultation needed to be simpler.',
      ],
    },
    why: 'For most clients, the website is the first impression of an agency. An outdated site makes a good business look less established — and when visitors can’t quickly get answers or book a conversation, they move on to the next agency.',
    deliverables: [
      {
        id: 'website',
        title: 'A complete website redesign',
        text: 'A modern, professional website that presents the agency the way it deserves to be seen.',
        features: [
          'A more modern, credible brand',
          'Better presentation of the business to potential clients',
          'Stronger online recognition in Skopje',
        ],
        media: ['desktop', 'mobile', 'old'],
        quote: 'website',
      },
      {
        id: 'chatbot',
        title: 'An integrated AI chatbot',
        text: 'Built directly into the website — so the site is more than a digital brochure. It actively engages and converts potential customers.',
        features: [
          'Answers client questions instantly',
          'Provides information to visitors',
          'Books consultations automatically',
          'Captures potential customer enquiries',
          'Helps generate a steady flow of new leads every week',
        ],
        media: ['chatbot', 'booking'],
        quote: 'chatbot',
      },
    ],
    how: [
      'A potential client lands on the new website.',
      'They ask the AI chatbot a question and get an answer instantly.',
      'When they’re ready, the chatbot books a consultation automatically.',
      'Their enquiry is captured, so the agency can follow up.',
    ],
    results: [
      {
        title: 'What changed',
        items: [
          { label: 'A modern, professional website that elevated the brand.' },
          { label: 'Much stronger online recognition in Skopje, as the owner reports.' },
          { label: 'Client questions answered instantly, at any hour.' },
          { label: 'Consultations booked automatically.' },
          { label: 'A steady flow of new leads every week, according to the owner.' },
        ],
      },
    ],
    media: {
      desktop: {
        label: 'Redesigned website — full desktop screenshot',
        alt: 'Desktop screenshot of the new website CnT AI designed for a real estate agency in Skopje',
        caption: 'The new website on desktop.',
      },
      mobile: {
        label: 'Redesigned website — mobile screenshot',
        alt: 'The redesigned real estate agency website on a mobile phone',
        caption: 'And on mobile.',
      },
      old: {
        label: 'Previous website (optional, for before/after)',
        alt: 'Screenshot of the agency’s previous, outdated website',
        caption: 'The previous website.',
      },
      chatbot: {
        label: 'The built-in AI chatbot',
        alt: 'The AI chatbot on the agency’s new website answering a client’s question',
        caption: 'The built-in AI chatbot answers client questions instantly.',
      },
      booking: {
        label: 'Consultation booking flow (optional)',
        alt: 'The AI chatbot booking a consultation for a website visitor',
        caption: 'Consultations are booked automatically.',
      },
    },
  },
};

export const caseStudies = {
  items,

  /** Labels used across case-study components. */
  ui: {
    caseStudy: 'Case study',
    readFull: 'Read the full case study',
    allCases: 'All case studies',
    backToResults: 'All results & case studies',
    problem: 'The problem',
    why: 'Why it mattered',
    built: 'What we built',
    deliverable: 'Deliverable',
    how: 'How it works',
    results: 'Results',
    inWords: 'In {name}’s words',
    fullTestimonial: 'The full testimonial',
    translated: 'Translated from English',
    original: 'Read the original (English)',
    before: 'Before',
    after: 'After',
    listing: { now: 'Now', switch: 'Show the listing before or now', reviews: 'Google reviews', rating: 'average rating', replay: 'Replay', caption: 'The gym’s own Google listing, before we started and now.' },
    client: 'Client',
    owner: 'Owner',
    services: 'Services',
    builtFor: 'What we built',
    videos: 'The videos',
    playVideo: 'Play video',
    gallery: 'More from this project',
    enlarge: 'Enlarge image',
    close: 'Close',
    next: 'Next case study',
    previous: 'Previous case study',
    identified: 'Named with the client’s permission',
    anonymised: 'Business name kept private',
    beforeAfterWebsite: 'Before and after',
    serviceEyebrow: 'Client work',
    serviceTitle: 'Built for real businesses — in the owners’ words',
    /** Development-only image placeholders. Never shown on the live site. */
    slot: {
      title: 'Image slot',
      add: 'Add',
      optional: 'optional',
      review: 'Privacy review pending — hidden on the live site until approved',
      video: 'Video slot',
    },
  },

  /** Homepage proof section. */
  home: {
    eyebrow: 'Real clients · real results',
    title: 'Don’t take our word for it. Take theirs.',
    lead: 'Real businesses, the systems we built for them, and what their owners say about the results — in full, in their own words.',
    tilesLabel: 'Selected results',
    note: 'Selected examples from a wider range of projects and client work.',
    cta: 'See all case studies',
  },

  /** Results & case studies page. */
  page: {
    meta: {
      title: 'Results & Case Studies',
      description:
        'Real CnT AI client work: review growth for Powerhouse Gym Detroit and Renasanz Salon Berlin, AI chatbots, a custom team dashboard, AI video production and a new website — with the owners’ own words.',
    },
    hero: {
      eyebrow: 'Results & case studies',
      title: 'Real businesses. Real systems. Real results.',
      lead: 'These are real projects for real businesses — what wasn’t working, exactly what we built, what changed, and what the owners themselves say about it.',
    },
    tilesTitle: 'At a glance',
    casesEyebrow: 'Case studies',
    casesTitle: 'What we built — and what changed',
    casesLead: 'Five projects across reviews, AI customer communication, custom software, video and websites.',
    testimonialsEyebrow: 'In their own words',
    testimonialsTitle: 'What the owners say',
    testimonialsLead: 'The complete testimonials, exactly as the owners wrote them.',
    note: 'Selected examples from a wider range of projects and client work. Results are specific to each client — every business is different, and none of these is a guaranteed outcome.',
    cta: {
      title: 'Your business could be the next case study',
      text: 'In a free consultation, we’ll find where your business is losing the most reviews, enquiries or time — and show you what we’d build. You see it working before you pay.',
    },
  },

  /** Headline tiles (homepage + Results page). Each links to its case study; the first is shown wider. */
  tiles: [
    { ref: 'powerhouse-gym', value: '~40+ → 300+', label: 'Google reviews — including 260+ five-star reviews in a little over four months', who: 'Powerhouse Gym, Detroit' },
    { ref: 'renasanz-salon', value: '~400 → 600+', label: 'five-star Google reviews in about three months', who: 'Renasanz Salon, Berlin' },
    { ref: 'car-dealership-video', value: '20+ hours', label: 'saved every month with AI video production', who: 'Car dealership, Skopje' },
    { ref: 'real-estate-operations', value: 'Custom dashboard', label: 'for the whole team, plus a 24/7 AI chatbot', who: 'Real estate agency, Skopje' },
    { ref: 'real-estate-website', value: 'New website', label: 'with an AI chatbot that books consultations', who: 'Real estate agency, Skopje' },
  ] as { ref: CaseId; value: string; label: string; who: string }[],
};
