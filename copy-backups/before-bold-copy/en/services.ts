import type { ServiceSlug } from '../../i18n/routes';

/**
 * Service content. Each service sells an OUTCOME first; technology appears
 * only in the "Under the hood" section near the bottom of its page.
 * The array order is the order services appear across the site:
 * the four primary offers first, then supporting services.
 */

export type VisualKey = 'reviews' | 'workflow' | 'reactivation' | 'website' | 'leadjourney' | 'video' | 'apps';
export type IconKey = 'star' | 'flow' | 'refresh' | 'browser' | 'chat' | 'play' | 'grid';
export type Tier = 'primary' | 'more';

export interface Service {
  slug: ServiceSlug;
  icon: IconKey;
  tier: Tier;
  /** The service's plain name. */
  name: string;
  /** Short name for menus. */
  navName: string;
  /** Outcome-led title used on cards. */
  outcome: string;
  /** One-line explanation for cards and menus. */
  short: string;
  /** The business benefit in a few words. */
  benefit: string;
  /** The problem it fixes, for the "symptom finder". */
  fixes: string;
  meta: { title: string; description: string };
  hero: { eyebrow: string; title: string; lead: string };
  problem: { title: string; story: string; signs: string[]; cost: string };
  solution: { title: string; paragraphs: string[] };
  features: { title: string; text: string }[];
  visual: { key: VisualKey; title: string; caption: string };
  steps: { title: string; text: string }[];
  benefits: string[];
  bestFor: string[];
  note?: { title: string; text: string };
  technical: string;
  faqs: { q: string; a: string }[];
  cta: { title: string; text: string; button: string };
  related: ServiceSlug[];
  showCalculator?: boolean;
  /** Id of a highlight result (src/content/proof.ts) to feature on this page. */
  featuredResult?: string;
  /** Show the live campaign block on this page. */
  showCampaign?: boolean;
  /** Mention the 48-hour standard implementation on this page. */
  fast?: boolean;
}

const services: Service[] = [
  // ───────────────────────────────────────────────────────────────── 1. Reviews (flagship)
  {
    slug: 'review-automation',
    icon: 'star',
    tier: 'primary',
    name: 'Google Review Growth Automation',
    navName: 'Review Growth Automation',
    outcome: 'Turn more happy customers into genuine Google reviews',
    short: 'Every customer is asked for feedback at the right moment, automatically — so your Google reputation finally reflects how good your business is.',
    benefit: 'A stronger reputation that wins the comparison.',
    fixes: 'Customers are happy in person, but your Google reviews don’t show it.',
    meta: {
      title: 'Google Review Growth Automation — More Genuine Reviews',
      description:
        'Automatically ask every customer for a Google review at the right moment. One gym client collected 260+ five-star reviews in a little over four months. No fake reviews, no incentives, no gating.',
    },
    hero: {
      eyebrow: 'Flagship · Google Review Growth Automation',
      title: 'Your next 100 reviews shouldn’t depend on someone remembering to ask.',
      lead: 'You already have happy customers. Most of them would leave a review if someone asked at the right moment and made it easy. We build the system that does exactly that — for every customer, every time — so your reputation grows while your team gets on with the work.',
    },
    problem: {
      title: 'Your competitors aren’t necessarily better. They might simply have more reviews.',
      story:
        'Picture someone searching for a business like yours. Two options appear. Similar prices, similar photos. One has a handful of reviews, the newest from last spring. The other has hundreds, with fresh ones every week. Nobody needs to think about it — they choose the one that looks trusted. That’s how good businesses lose customers they never even knew about. Not because of the work they do, but because their happiest customers walked out the door without ever being asked.',
      signs: [
        'Customers often tell you they’re happy — but few say it on Google.',
        'Asking for reviews depends on whoever is working and how busy it is.',
        'Your newest review is weeks or months old.',
        'A competitor with more reviews appears more trustworthy, even if you’re better.',
        'One unhappy review sits near the top because there’s so little recent feedback around it.',
      ],
      cost:
        'Every satisfied customer who leaves without being asked is a recommendation you’ll never get back. Multiply that by every customer, every week — that’s the reputation gap between you and the business that asks consistently.',
    },
    solution: {
      title: 'Consistency, not luck',
      paragraphs: [
        'We connect to the moment a customer has genuinely been served — a completed booking, a paid invoice, a finished visit or job — and send a short, friendly feedback request at the right time, by SMS, email or WhatsApp.',
        'One tap opens your Google review page. No apps, no accounts, no friction. A polite reminder follows if needed, and then it stops. Asking for reviews becomes a process that happens every day, instead of something staff occasionally remember to do.',
      ],
    },
    features: [
      { title: 'Perfectly timed requests', text: 'Sent when the experience is fresh — not days later, not in the middle of the visit.' },
      { title: 'One-tap review link', text: 'Customers land directly on your Google review form. Seconds, not minutes.' },
      { title: 'Your voice, your brand', text: 'Messages written to sound like your business, in your customers’ language.' },
      { title: 'Gentle reminders', text: 'One polite follow-up for people who meant to and forgot. Then it stops.' },
      { title: 'Every customer, equally', text: 'No filtering, no gating — the same invitation goes to everyone you serve.' },
      { title: 'Progress you can see', text: 'A simple view of requests sent and reviews arriving, so you know it’s working.' },
    ],
    visual: {
      key: 'reviews',
      title: 'How a happy customer becomes a review',
      caption: 'Illustrative flow. Channels, timing and wording are set up for your business and approved by you.',
    },
    steps: [
      { title: 'A customer completes a purchase or service', text: 'The system recognises a real, completed interaction — from your booking, POS, CRM or invoicing tool.' },
      { title: 'A request is sent at the right time', text: 'A short, personal message by SMS, email or WhatsApp, while the experience is still fresh.' },
      { title: 'The customer can leave feedback in seconds', text: 'One tap opens your Google review page. No apps, no accounts to create.' },
      { title: 'Your reviews grow consistently', text: 'Genuine reviews keep arriving week after week — instead of the occasional one.' },
    ],
    benefits: [
      'A stronger Google reputation',
      'More genuine customer reviews',
      'More trust from people who haven’t met you yet',
      'More reasons for prospects to choose you',
      'Credibility when customers compare you with competitors',
      'No dependence on employees remembering to ask',
      'A consistent review process that runs every day',
    ],
    bestFor: ['Gyms and fitness studios', 'Restaurants, cafés and hospitality', 'Clinics and dental practices', 'Salons and beauty', 'Local services and trades', 'Any business with regular customers'],
    note: {
      title: 'Genuine reviews only',
      text: 'We never buy reviews, write fake ones, reward customers for positive reviews, or ask only the customers we expect to be happy. Every customer gets the same invitation. That keeps you within Google’s rules — and keeps your reputation worth trusting. We can’t promise every customer will leave a review, or that every review will be five stars; we can promise every customer will be asked properly.',
    },
    technical:
      'We connect to the system that knows when a customer has been served — booking platforms, POS, CRM, invoicing or a simple form — and send requests by SMS, email or WhatsApp with a direct link to your Google review page. Delivery, timing and reminders are configured per business. Standard set-ups are designed to be ready within 48 hours once we have access to your tools and your approved message.',
    faqs: [
      { q: 'Is it allowed to ask customers for Google reviews?', a: 'Yes. Google allows businesses to ask customers for reviews. What it prohibits is incentivising reviews, posting fake ones, and selectively asking only happy customers (“review gating”). Our systems ask everyone equally.' },
      { q: 'How many reviews will I get?', a: 'It depends on how many customers you serve and how they feel about you. One gym client collected more than 260 five-star reviews in a little over four months — but that’s one real result, not a promise. Our ambition with every client is to help double their genuine review count; it’s a target, not a guarantee.' },
      { q: 'Will this get me to the top of Google?', a: 'Nobody can honestly promise that. More genuine, recent reviews strengthen your reputation and make you more competitive, but Google rankings depend on many factors.' },
      { q: 'What if someone leaves a negative review?', a: 'It can happen with any honest process — and handled well, it builds trust. A steady flow of genuine reviews also means one unhappy review no longer dominates your profile. We can help you set up a professional way to respond.' },
      { q: 'How quickly can it be running?', a: 'Standard set-ups are designed to be ready within 48 hours once we have access to the tools involved and your approved wording. You see it working before you pay.' },
    ],
    cta: {
      title: 'How many happy customers left today without leaving a review?',
      text: 'In a free consultation we’ll look at how many customers you serve, how reviews are requested today, and what a consistent system could change. You see it working before you pay.',
      button: 'Start growing your reviews',
    },
    related: ['ai-chatbots', 'lead-reactivation', 'custom-apps'],
    featuredResult: 'gym-reviews',
    showCampaign: true,
    fast: true,
  },

  // ───────────────────────────────────────────────────────────────── 2. Lead generation & AI chatbots
  {
    slug: 'ai-chatbots',
    icon: 'chat',
    tier: 'primary',
    name: 'AI Chatbots & Automated Lead Follow-up',
    navName: 'AI Chatbots & Lead Generation',
    outcome: 'Capture, qualify and convert more enquiries',
    short: 'An AI chatbot that answers visitors instantly, captures and qualifies leads, and hands them to automated follow-up — so interested people become customers.',
    benefit: 'More enquiries turned into customers.',
    fixes: 'Enquiries wait hours for a reply, and quotes are never followed up.',
    meta: {
      title: 'AI Chatbots & Automated Lead Follow-up',
      description:
        'AI chatbots that answer website visitors instantly, capture contact details, qualify enquiries and connect to automated follow-up. A complete lead-conversion system — ready fast, shown working before you pay.',
    },
    hero: {
      eyebrow: 'Automated lead generation · AI chatbots & follow-up',
      title: 'Stop losing potential customers just because nobody replied — or nobody followed up.',
      lead: 'Someone is interested in your business right now. They have a question, and they’ll choose whoever answers it first. We build complete lead-conversion systems: an AI chatbot that responds instantly, captures and qualifies the enquiry, and automated follow-up that keeps it moving until there’s a clear answer.',
    },
    problem: {
      title: 'Most businesses don’t lose leads on price. They lose them to silence.',
      story:
        'A visitor lands on your website at 22:15 with a simple question about availability. There’s nobody to ask, so they open the next business on the list. The next day, someone asks for a quote — you send it, they don’t reply, and nobody follows up because everyone is busy. None of these people said no. They simply didn’t hear back fast enough, or often enough. Every one of them was an opportunity you’d already paid to attract.',
      signs: [
        'Website and social messages wait hours for a reply.',
        'Enquiries outside working hours are answered the next day — if at all.',
        'Your team answers the same questions all day.',
        'Quotes are sent and never mentioned again.',
        'You don’t know how many enquiries quietly went nowhere.',
      ],
      cost:
        'When interested people wait, they don’t wait for you — they contact the next business. Every unanswered question and every forgotten follow-up is a customer who chose someone else.',
    },
    solution: {
      title: 'A complete lead-conversion system — not just a chat window',
      paragraphs: [
        'Your AI chatbot is trained on information you approve: services, prices, opening hours, policies and the questions your customers really ask. It answers visitors instantly, asks the right qualifying questions, and captures their details and what they need.',
        'The enquiry then goes to the right person on your team, with the whole conversation attached — and automated follow-up takes over: a quick reply, timely reminders and polite check-ins until the person books, buys or says no. Nobody interested is forgotten.',
      ],
    },
    features: [
      { title: 'Instant answers, any hour', text: 'Visitors get accurate replies in seconds — evenings, weekends and holidays included.' },
      { title: 'Lead capture', text: 'Name, contact details and what they’re looking for, collected naturally in conversation.' },
      { title: 'Qualification', text: 'The chatbot asks the questions that matter — budget, timing, location, service — and identifies who’s ready to buy.' },
      { title: 'Smart handover', text: 'Qualified enquiries go to the right person with full context. Sensitive or unusual questions go to a human.' },
      { title: 'Automated follow-up', text: 'Well-timed messages by email, SMS or WhatsApp that stop the moment someone replies or books.' },
      { title: 'Outreach to new enquiries', text: 'Every new lead — from forms, ads or portals — gets an immediate, personal first response.' },
    ],
    visual: {
      key: 'leadjourney',
      title: 'The complete customer journey',
      caption: 'Illustrative journey. Questions, qualification and follow-up timing are designed around your business.',
    },
    steps: [
      { title: 'A visitor enters your website', text: 'They arrive with a question — at any hour.' },
      { title: 'The AI chatbot engages and answers', text: 'Accurate answers from information you’ve approved.' },
      { title: 'It captures details and understands the need', text: 'Contact details, requirements and urgency — recorded automatically.' },
      { title: 'Your business receives a qualified enquiry', text: 'Sent to the right person, with the conversation attached.' },
      { title: 'Automated outreach and follow-up convert it', text: 'Consistent, polite follow-up until there’s a clear answer.' },
    ],
    benefits: [
      'Faster responses — in seconds, not hours',
      'Enquiries captured outside working hours',
      'Fewer missed opportunities',
      'A better first experience for every customer',
      'More consistent lead conversion',
      'Your team freed from repeating the same answers',
    ],
    bestFor: ['Real estate agencies', 'Clinics and dental practices', 'Gyms and studios', 'Restaurants and hotels', 'Service businesses that send quotes', 'Agencies and B2B services'],
    note: {
      title: 'Honest by design',
      text: 'Your chatbot only answers from information you’ve approved, says clearly when it doesn’t know, and passes anything sensitive to a person. Follow-up messages include a clear way to opt out and respect applicable communication rules.',
    },
    technical:
      'Built with modern AI language models, grounded in a knowledge base of your approved content, and placed on your website (and, where possible, your messaging channels). Captured leads flow into your CRM, inbox or a lightweight lead list we set up, and follow-up sequences run by email, SMS or WhatsApp depending on consent and preference. Standard set-ups are designed to be ready within 48 hours once scope, access and content are provided.',
    faqs: [
      { q: 'Will it sound like a robot?', a: 'No. It’s written in your tone of voice and tested against the questions your customers really ask before anyone else sees it.' },
      { q: 'What if it doesn’t know the answer?', a: 'It says so, captures the person’s details and passes the question to your team — instead of guessing.' },
      { q: 'Isn’t this just a chatbot?', a: 'The chatbot is the front door. The value is the whole system behind it: capture, qualification, handover and follow-up, so enquiries actually become customers.' },
      { q: 'Can we see the conversations?', a: 'Yes. Every conversation and lead is visible to your team, so you can learn what customers are asking for.' },
      { q: 'Won’t follow-up messages annoy people?', a: 'Not when they’re relevant, sensibly spaced and stop as soon as someone replies. Every message includes an easy way to opt out.' },
    ],
    cta: {
      title: 'Someone is interested in your business right now.',
      text: 'Are you making it easy for them to become your next customer? In a free consultation we’ll map your enquiries and show you what a complete lead-conversion system would look like.',
      button: 'See your automation in action',
    },
    related: ['review-automation', 'lead-reactivation', 'websites'],
    fast: true,
  },

  // ───────────────────────────────────────────────────────────────── 3. Customer reactivation
  {
    slug: 'lead-reactivation',
    icon: 'refresh',
    tier: 'primary',
    name: 'Customer Reactivation',
    navName: 'Customer Reactivation',
    outcome: 'Turn past customers and old leads into new sales',
    short: 'Personalised, automated re-engagement that brings previous customers back and revives old enquiries — from the database you already have.',
    benefit: 'More sales from contacts you’ve already won.',
    fixes: 'You have a list of past customers and old leads that nobody contacts.',
    meta: {
      title: 'Customer Reactivation — Win Back Past Customers & Old Leads',
      description:
        'Your next customers might already be in your database. Personalised, automated re-engagement for past customers and old leads — respectful, consent-aware, and shown working before you pay.',
    },
    hero: {
      eyebrow: 'Customer reactivation',
      title: 'Your next customers might already be in your database.',
      lead: 'Before spending more money finding new customers, look at the ones you’ve already won. Hundreds — sometimes thousands — of past customers and old enquiries already know your business. Most of them simply haven’t heard from you in a long time. We build personalised systems that reconnect with them.',
    },
    problem: {
      title: 'How many customers haven’t heard from your business in the last six months?',
      story:
        'Every business builds up a quiet list: customers who bought once and never returned, regulars who drifted away, people who asked for a price and never booked, leads from campaigns you paid for. Each of them already knows who you are. But without a system, nobody contacts them — and the only way to grow becomes paying for new attention, again and again, while the most valuable list you own collects dust.',
      signs: [
        'You have past customers you haven’t contacted since their last purchase.',
        'Old enquiries sit in an inbox, spreadsheet or booking system.',
        'You only think of a customer when they come back on their own.',
        'Most of your marketing budget goes on finding brand-new people.',
        'Seasonal or repeat services rely on customers remembering by themselves.',
      ],
      cost:
        'Winning a brand-new customer usually takes more effort and money than re-engaging someone who already knows you. Every contact left in silence is an opportunity you paid for once — and are now ignoring.',
    },
    solution: {
      title: 'Personal, relevant and well-timed — never a mass blast',
      paragraphs: [
        'We start with the data you already have: booking history, customer lists, CRM records and old enquiries. We clean it, then group people by situation — bought once, gone quiet, asked but never booked, due for a repeat service.',
        'Each group gets messages that make sense for them: a reminder when a service is due, a relevant offer, a genuine check-in. Replies go straight to your team with the full history attached. Opt-outs are honoured immediately.',
      ],
    },
    features: [
      { title: 'Database clean-up', text: 'Duplicates removed, contacts organised, consent checked before anything is sent.' },
      { title: 'Smart grouping', text: 'Contacts grouped by what they bought, when, and what they asked about.' },
      { title: 'Personalised messages', text: 'Written in your voice, using real context — never “Dear customer”.' },
      { title: 'Relevant offers', text: 'Promote the right service or offer to the right group at the right moment.' },
      { title: 'Automatic timing', text: 'Reminders when a repeat service is due or a season starts.' },
      { title: 'Replies to your team', text: 'Interested contacts reach the right person instantly, with context.' },
    ],
    visual: {
      key: 'reactivation',
      title: 'From a forgotten list to returning customers',
      caption: 'Illustrative example. Groups, messages and timing are designed for your business and approved by you.',
    },
    steps: [
      { title: 'Audit your contacts', text: 'We look at where your customer and lead data lives, and what consent you hold.' },
      { title: 'Group and plan', text: 'We group contacts by situation and design the message and timing for each group.' },
      { title: 'Launch carefully', text: 'A small group first, then scale up once replies and deliverability look right.' },
      { title: 'Hand over and refine', text: 'Interested contacts reach your team fast. We refine what gets the best response.' },
    ],
    benefits: [
      'Previous customers brought back',
      'Old opportunities recovered',
      'More value from the database you already own',
      'Additional purchases from people who trust you',
      'Less dependence on constantly buying new leads',
      'Relevant offers reaching the right people',
    ],
    bestFor: ['Clinics and dental practices', 'Gyms and studios', 'Salons and beauty', 'Real estate agencies', 'Restaurants and hospitality', 'Service businesses with repeat customers'],
    note: {
      title: 'Respectful by design',
      text: 'We only contact people you have a genuine relationship with and an appropriate basis to contact, include a clear way to opt out in every message, honour opt-outs immediately and follow applicable communication and data-protection rules. Good reactivation feels like good service — not spam.',
    },
    technical:
      'Built on your existing CRM, booking, email and messaging platforms — or a lightweight contact list we set up for you. Campaigns run by email, SMS or WhatsApp depending on consent and what your customers prefer. AI can help personalise messages and sort incoming replies, always with your approval of the approach.',
    faqs: [
      { q: 'Won’t this annoy our customers?', a: 'Not when it’s done well. Messages are relevant, sensibly spaced, stop as soon as someone replies, and always include an easy way to opt out.' },
      { q: 'Our contact data is a mess. Is that a problem?', a: 'It’s very common, and part of the job. We clean, de-duplicate and organise what you have before anything is sent.' },
      { q: 'Can we approve messages before they go out?', a: 'Always. Nothing reaches your customers without your approval — and you see the working system before you pay.' },
      { q: 'What about GDPR and consent?', a: 'We check what basis you have to contact each group, only message people you have a genuine relationship with, and honour opt-outs immediately.' },
    ],
    cta: {
      title: 'Before you spend more on finding new customers…',
      text: 'Let’s look at the ones you already have. In a free consultation we’ll review where your past customers and old leads live, and what a respectful reactivation system could bring back.',
      button: 'Look at my customer list',
    },
    related: ['review-automation', 'ai-chatbots', 'custom-apps'],
    fast: true,
  },

  // ───────────────────────────────────────────────────────────────── 4. Custom automations & applications
  {
    slug: 'custom-apps',
    icon: 'grid',
    tier: 'primary',
    name: 'Custom Automations & Applications',
    navName: 'Custom Automations & Apps',
    outcome: 'Hours of manual work, handled by a system built for you',
    short: 'We investigate the time-consuming processes in your business and build automations or applications around how you actually work.',
    benefit: 'Hours returned, mistakes removed.',
    fixes: 'A process takes hours every week, and everyone knows it shouldn’t.',
    meta: {
      title: 'Custom Automations & Business Applications',
      description:
        'Tell us what wastes your team’s time. We investigate the process and build a custom automation or application around it — data entry, spreadsheets, reports, bookings, documents and disconnected tools.',
    },
    hero: {
      eyebrow: 'Custom automations & applications',
      title: 'Have a process that takes hours but shouldn’t?',
      lead: 'Tell us what wastes your team’s time. We’ll build a system to handle it. We don’t sell predefined packages — we investigate how your business actually works, find where the hours go, and build automations or applications around your real workflow.',
    },
    problem: {
      title: 'Every business has work that quietly eats the week.',
      story:
        'It started as a quick fix. A spreadsheet here, a copy-paste routine there, a report someone builds by hand every Monday. Now it runs scheduling, pricing, stock or client tracking — and only one person really understands it. Details are typed into three systems. Mistakes are found by customers. Nobody chose to work this way; it just grew. And every week, it costs the same hours again.',
      signs: [
        'The same information is typed into several tools.',
        'Reports are assembled by hand every week or month.',
        'Critical information lives in files called “FINAL_v3_new.xlsx”.',
        'Bookings, requests or documents are processed one by one.',
        'Your software doesn’t talk to each other, so people do.',
      ],
      cost:
        'An hour a day of manual work is more than 200 hours a year — per person. You’re paying skilled people to do work a system could do, and accepting the mistakes that come with it.',
    },
    solution: {
      title: 'A personalised business improvement service — not a software shop',
      paragraphs: [
        'We start by investigating: which tasks repeat, where information is copied, where mistakes happen and who waits on whom. Then we decide honestly whether an automation, a custom application, or simply a better use of your existing tools will solve it.',
        'Practically any repetitive, rule-based process can be examined. Standard automations are designed to be ready within 48 hours; larger applications are built in stages with a timeline agreed up front. Either way, you see it working before you pay.',
      ],
    },
    features: [
      { title: 'Data entry, eliminated', text: 'Information captured once and synced everywhere it’s needed.' },
      { title: 'Spreadsheets, replaced', text: 'Fragile files turned into a reliable shared tool your whole team can use.' },
      { title: 'Reports on autopilot', text: 'Numbers collected and reports prepared before anyone asks.' },
      { title: 'Bookings & requests', text: 'Requests received, confirmed, scheduled and tracked without the back-and-forth.' },
      { title: 'Document processing', text: 'Invoices, forms and documents read, sorted and filed automatically.' },
      { title: 'Connected systems', text: 'Your existing tools finally talking to each other.' },
    ],
    visual: {
      key: 'apps',
      title: 'From five fragile files to one tool your team trusts',
      caption: 'Illustrative example. Every automation and application is designed around your own process and data.',
    },
    steps: [
      { title: 'Investigate', text: 'We map the process with the people who do it, and measure where time goes.' },
      { title: 'Decide honestly', text: 'Automation, custom app or existing tools — we recommend what actually fits.' },
      { title: 'Build and demonstrate', text: 'Standard automations in as little as 48 hours; larger apps in agreed stages. You see it working first.' },
      { title: 'Launch and support', text: 'Your team is shown how it works, and we refine it as your business changes.' },
    ],
    benefits: [
      'Hours of employee time saved every week',
      'Fewer mistakes and less re-work',
      'Simpler, calmer operations',
      'Software built around your actual workflow',
      'One reliable source of truth',
      'Processes that don’t depend on one person',
    ],
    bestFor: ['Businesses running on spreadsheets', 'Companies with unusual processes', 'Agencies and service providers', 'Teams with staff in the field', 'Businesses that process lots of documents'],
    technical:
      'We use modern, well-supported technology: automation platforms where they save time and cost, and custom web applications where flexibility matters — accessible in any browser and on mobile. Hosting, security, backups and ownership are agreed in writing before work begins.',
    faqs: [
      { q: 'Can you really automate “practically any” process?', a: 'We can investigate practically any repetitive, time-consuming process and tell you honestly whether automation or a custom application can solve it. Some processes need human judgement — we’ll say so.' },
      { q: 'Isn’t custom software expensive?', a: 'It can be, which is why we start with the part of the process where the return is clearest, often as a small first version. And you only pay once you’ve seen it working and approved it.' },
      { q: 'Who owns what you build?', a: 'Ownership, access and hosting are agreed in writing before any work starts.' },
      { q: 'Can it work alongside our existing software?', a: 'Yes. Custom tools usually connect your existing systems rather than replacing them.' },
    ],
    cta: {
      title: 'Tell us what wastes your team’s time.',
      text: 'We’ll investigate the process with you and show you what a system built for it would look like — and you only pay once you’ve seen it working.',
      button: 'See what we can automate in your business',
    },
    related: ['workflow-automation', 'ai-chatbots', 'websites'],
    showCalculator: true,
    fast: true,
  },

  // ──────────────────────────────────────────────────────────── Workflow automation
  {
    slug: 'workflow-automation',
    icon: 'flow',
    tier: 'more',
    name: 'Business Workflow Automation',
    navName: 'Workflow Automation',
    outcome: 'Give your team back the hours admin quietly takes',
    short: 'We remove the copying, checking and chasing that fills your team’s day, and connect the tools that don’t talk to each other.',
    benefit: 'Less admin, fewer errors, more time for customers.',
    fixes: 'People re-type the same information into several tools, and processes depend on someone remembering.',
    meta: {
      title: 'Business Workflow Automation — Remove Repetitive Admin',
      description:
        'Stop paying people to copy information between tools. We automate repetitive admin, connect disconnected platforms and build processes that run reliably, every time.',
    },
    hero: {
      eyebrow: 'Business Workflow Automation',
      title: 'Your team wasn’t hired to copy and paste.',
      lead:
        'Yet somewhere in your business, someone spends part of every day moving information from one place to another, checking it, and moving it again. We find that work and make it run by itself — accurately, instantly, and without anyone needing to remember.',
    },
    problem: {
      title: 'The work that became somebody’s job by accident',
      story:
        'It starts small. An order arrives by email, so someone types it into a spreadsheet. Then into the invoicing tool. Then they send a confirmation, and update the calendar. Nobody designed this process — it just grew. Now it takes hours every week, it falls apart when that person is on holiday, and every manual step is another chance for a mistake to reach a customer.',
      signs: [
        'The same information is typed into more than one system.',
        'Someone has to “check the inbox” to find out if anything needs doing.',
        'Reports take hours to assemble from several sources.',
        'Things slip when one particular person is away.',
        'New staff need weeks to learn “how we do things here”.',
        'Mistakes in orders, invoices or bookings are found by customers first.',
      ],
      cost:
        'Manual processes don’t only cost time. They limit how much your business can grow before you have to hire, and they make every busy period riskier than it needs to be.',
    },
    solution: {
      title: 'Processes that run themselves — and call you when they need you',
      paragraphs: [
        'We map how work really moves through your business — not how it looks on paper — and find the steps that are repetitive, rule-based and time-consuming. Then we connect your existing tools so information flows between them automatically.',
        'Your people stay in charge of the decisions that need judgement. The system handles everything around them, and flags anything unusual instead of failing silently.',
      ],
    },
    features: [
      { title: 'No more re-typing', text: 'Orders, enquiries, bookings and form submissions flow into the right systems by themselves.' },
      { title: 'Tools that talk to each other', text: 'Email, spreadsheets, CRM, calendar, accounting and messaging share information automatically.' },
      { title: 'The right alert at the right time', text: 'The right person is notified the moment something needs them — not whenever someone checks.' },
      { title: 'Documents on autopilot', text: 'Quotes, invoices, confirmations and reports generated from your data, consistently formatted.' },
      { title: 'Clear handovers', text: 'Defined steps for who does what next, with reminders when something stalls.' },
      { title: 'AI only where it earns its place', text: 'Reading emails, pulling details from documents or sorting requests — used where it’s reliable and saves real time.' },
    ],
    visual: {
      key: 'workflow',
      title: 'The same order. Two very different days.',
      caption: 'Illustrative example of an order process before and after automation.',
    },
    steps: [
      { title: 'Walk through the work', text: 'We go through day-to-day operations with the people who actually do them, and list every repetitive task.' },
      { title: 'Prioritise by impact', text: 'We rank opportunities by time saved, errors avoided and effort to build — then start with the biggest win.' },
      { title: 'Build and test', text: 'We build around your existing tools and test with real scenarios before anything goes live.' },
      { title: 'Hand over and monitor', text: 'Your team gets a clear explanation of what now runs automatically, and we monitor it so problems are caught early.' },
    ],
    benefits: [
      'Hours of repetitive work removed from every week',
      'Fewer mistakes reaching customers',
      'Processes that don’t depend on one person',
      'Faster turnaround on orders, bookings and requests',
      'Room to grow before you need to hire',
    ],
    bestFor: ['Businesses handling orders or bookings', 'Clinics and practices', 'Agencies and professional services', 'Companies juggling several software tools', 'Teams that spend evenings on admin'],
    technical:
      'We typically build on workflow platforms such as n8n, connecting your tools through their official integrations, APIs and webhooks, and write custom code where a platform falls short. Where it helps, we add AI models to read, classify and summarise information. The stack is chosen for reliability, running cost and what your team can comfortably live with — not for what’s fashionable.',
    faqs: [
      { q: 'Do we have to replace our current software?', a: 'Almost never. The point is to make the tools you already use work together. If one genuinely holds you back, we’ll tell you and explain why.' },
      { q: 'What happens if an automation fails?', a: 'We build in error handling and alerts so failures are flagged instead of silently ignored, and we monitor the systems we build.' },
      { q: 'What shouldn’t be automated?', a: 'Anything that relies on judgement, relationships or nuance should stay with people. Automation should handle the repetitive work around those moments, not replace them.' },
      { q: 'How will we know it was worth it?', a: 'Before we build, we agree what should improve — such as hours spent on a task, or how quickly orders are confirmed — so the result can be checked, not guessed.' },
    ],
    cta: {
      title: 'Where do your team’s hours actually go?',
      text: 'In a free consultation, we’ll walk through a typical week with you and point out the work that could run on its own.',
      button: 'Find my automation opportunities',
    },
    related: ['custom-apps', 'lead-reactivation', 'ai-chatbots'],
    showCalculator: true,
  },

  // ───────────────────────────────────────────────────────────────────── Websites
  {
    slug: 'websites',
    icon: 'browser',
    tier: 'more',
    name: 'Website Design & Development',
    navName: 'Websites',
    outcome: 'A website that wins enquiries, not just visitors',
    short: 'Fast, credible websites designed around one job: turning the right visitors into enquiries and customers.',
    benefit: 'More enquiries from the visitors you already get.',
    fixes: 'People visit your website, then leave without getting in touch.',
    meta: {
      title: 'Website Design & Development That Generates Enquiries',
      description:
        'Websites built to earn trust and generate enquiries: clear messaging, fast performance, mobile-first design, and enquiry capture connected to your follow-up system.',
    },
    hero: {
      eyebrow: 'Website Design & Development',
      title: 'If your website doesn’t bring in enquiries, it’s an expensive brochure.',
      lead:
        'Visitors decide within moments whether a business looks trustworthy and worth contacting. We design and build websites that make that decision easy — clear about what you do, convincing about why you, and connected to systems that respond to every enquiry.',
    },
    problem: {
      title: 'Visitors arrive. Then they quietly leave.',
      story:
        'Someone finds your business and clicks through. They land on a homepage that talks about “quality and passion” without saying what you actually do, who it’s for, or how to get started. The contact form is three scrolls down. The page is slow on their phone. They tap back and open the next result. You never knew they were there.',
      signs: [
        'You rarely receive enquiries through your website.',
        'You don’t know what visitors do on it — or where they leave.',
        'It looks dated, or broken on a phone.',
        'Changing a sentence means waiting on someone else.',
        'It describes your business, but doesn’t make a case for choosing you.',
        'Website enquiries land in an inbox nobody watches closely.',
      ],
      cost:
        'Your website works around the clock — for you or against you. Every visitor who leaves confused may be someone you paid to attract through ads, social media or word of mouth.',
    },
    solution: {
      title: 'Designed to persuade. Built to perform. Connected to everything else.',
      paragraphs: [
        'We start with your customers: what they need to know, what worries them, and what would make them choose you. Then we write and design the site around those answers — clear messaging, real trust signals and an obvious next step on every page.',
        'Underneath, we make it fast, mobile-first and search-friendly, and connect every form and booking request to your follow-up system — so enquiries are answered quickly instead of waiting in an inbox.',
      ],
    },
    features: [
      { title: 'Copy that sells', text: 'Plain-language messaging that explains what you do, who it’s for and why it’s worth getting in touch.' },
      { title: 'Designed for phones first', text: 'Many visitors will meet you on a small screen. The experience is designed for that first.' },
      { title: 'Speed and search foundations', text: 'Fast loading, clean structure and the technical basics search engines expect.' },
      { title: 'Enquiry capture that works', text: 'Smart forms, booking links and chat that make getting in touch effortless — and trigger instant responses.' },
      { title: 'Trust built in', text: 'Space for reviews, case studies, credentials and real photos — the evidence people look for before contacting you.' },
      { title: 'Easy to keep current', text: 'Edit the content you change often yourself, or let us maintain it for you.' },
    ],
    visual: {
      key: 'website',
      title: 'The anatomy of a website that brings in enquiries',
      caption: 'What we design every page around. Illustrative layout.',
    },
    steps: [
      { title: 'Discover', text: 'We learn your business, customers and competitors — and what a valuable enquiry looks like for you.' },
      { title: 'Message and structure', text: 'We plan the pages and write the copy before designing, so the design serves the message.' },
      { title: 'Design and build', text: 'You review the design, then we build a fast, responsive site and connect every form.' },
      { title: 'Launch and improve', text: 'We launch, set up privacy-friendly measurement, and refine based on how visitors behave.' },
    ],
    benefits: [
      'More enquiries from your existing visitors',
      'A first impression that matches the quality of your work',
      'Website enquiries answered quickly',
      'Fast on any device',
      'Content you can update without waiting',
    ],
    bestFor: ['Businesses with an outdated site', 'Service businesses that rely on enquiries', 'Clinics, agencies and professional services', 'New businesses building credibility', 'Companies running ads to their site'],
    technical:
      'We build with modern frameworks that produce fast, secure, search-friendly sites, with analytics set up to respect visitor privacy. Forms connect to your CRM, email or automation platform. Hosting, domains and maintenance can be handled for you, or set up in accounts you own.',
    faqs: [
      { q: 'Do you write the content, or do we?', a: 'We write it with you. You know your business; we know how to turn that knowledge into copy that persuades. You approve everything.' },
      { q: 'Can you improve our existing site instead of rebuilding it?', a: 'Sometimes that’s the smarter move. We’ll assess what you have and recommend whichever option gives you the better return.' },
      { q: 'Will we be able to edit it ourselves?', a: 'Yes, where it makes sense. We set up simple editing for the content you change often.' },
      { q: 'Will it rank on Google?', a: 'We build the technical foundations search engines expect. Rankings also depend on competition, content and reviews — and we’ll be honest about what it takes in your market.' },
    ],
    cta: {
      title: 'What happens when someone lands on your website today?',
      text: 'In a free consultation, we’ll look at your current site through your customers’ eyes and show you where it’s losing them.',
      button: 'Review my website with me',
    },
    related: ['ai-chatbots', 'lead-reactivation', 'review-automation'],
  },

  // ──────────────────────────────────────────────────────────────────── AI video
  {
    slug: 'ai-video',
    icon: 'play',
    tier: 'more',
    name: 'AI Video & Advertising',
    navName: 'AI Video & Advertising',
    outcome: 'Stay visible without a production team',
    short: 'Video, ad creatives and social content produced with AI-assisted workflows — consistent, on-brand and without the traditional production burden.',
    benefit: 'Consistent marketing output, without filming days.',
    fixes: 'Your social pages go quiet for weeks and your ads run the same tired creative.',
    meta: {
      title: 'AI Video, Ad Creatives & Social Content',
      description:
        'Stay consistently visible with AI-assisted video, advertising creatives and social content — planned around your business goals and produced without heavy production overheads.',
    },
    hero: {
      eyebrow: 'AI Video & Advertising',
      title: 'Online, quiet looks like closed.',
      lead:
        'Staying visible takes a steady stream of video, ads and posts — and most businesses don’t have the time, crew or budget to produce them. We use AI-assisted production to create engaging marketing content consistently, so you stay in front of the people who should be choosing you.',
    },
    problem: {
      title: 'Content is the job that’s always “next week”',
      story:
        'You know you should post more. You know video gets attention. But filming means organising people, locations and equipment, editing takes days, and by the time something is ready the moment has passed. So posting becomes occasional, ads run the same creative for months, and your online presence stops reflecting how good your business actually is.',
      signs: [
        'Your social accounts go weeks without anything new.',
        'Ads keep running the same creative because making new ones is a hassle.',
        'Video feels too expensive or complicated to do regularly.',
        'Content only happens when someone has spare time.',
        'Your posts look different every time, depending on who made them.',
      ],
      cost:
        'Attention goes to businesses that show up consistently. Every quiet week is a week your competitors stay in your customers’ minds instead of you.',
    },
    solution: {
      title: 'A content engine, not a one-off shoot',
      paragraphs: [
        'We plan content around what your business actually needs — bookings, enquiries, launches, seasonal offers — and produce it with AI-assisted workflows that combine generated visuals, voice and editing with your real brand assets.',
        'The result is a dependable pipeline of short videos, ad variations and social posts, in the right format for every platform, ready for your review and approval.',
      ],
    },
    features: [
      { title: 'Short-form video', text: 'Reels, Shorts and Stories built to earn attention in the first seconds.' },
      { title: 'Ad creatives and variations', text: 'Several versions of each ad to test headlines, visuals and formats — instead of guessing.' },
      { title: 'Product and service visuals', text: 'Clean, on-brand imagery and motion that shows what you offer.' },
      { title: 'Scripts and hooks', text: 'Written around your customers’ real questions, objections and reasons to buy.' },
      { title: 'Every format covered', text: 'Vertical, square and landscape versions, ready for each platform.' },
      { title: 'One consistent brand', text: 'Your colours, tone and visual style applied to everything we produce.' },
    ],
    visual: {
      key: 'video',
      title: 'One idea, every format, on a schedule',
      caption: 'Illustrative production flow. You approve everything before it’s published or used in ads.',
    },
    steps: [
      { title: 'Plan', text: 'We define goals, audience, key messages and the right mix of content for each platform.' },
      { title: 'Produce', text: 'We script and produce content with AI-assisted tools, combined with your real brand assets.' },
      { title: 'Approve', text: 'You review and approve everything before it’s published or used in ads.' },
      { title: 'Learn and repeat', text: 'We look at what performs and make more of what works.' },
    ],
    benefits: [
      'Consistent visibility without filming days',
      'Fresh ad creatives to test regularly',
      'Faster from idea to published post',
      'A coherent, recognisable brand',
      'Marketing that runs on a plan, not on spare time',
    ],
    bestFor: ['Restaurants, cafés and hospitality', 'Gyms and fitness studios', 'Real estate listings', 'E-commerce and retail', 'Businesses running paid social ads'],
    note: {
      title: 'Honest content only',
      text: 'We don’t create deceptive content, fake testimonials or misleading depictions of your products. AI helps us tell more of your real story, more efficiently — never invent one.',
    },
    technical:
      'We combine AI image, video and voice tools with conventional editing and design. Where real footage matters — your team, your premises, your products — we build it in. Usage rights and platform requirements are checked for every asset we deliver.',
    faqs: [
      { q: 'Won’t AI content look fake or generic?', a: 'Not when it’s directed well. We combine AI tools with your real brand assets and human editing, and we’re selective about where generated visuals are appropriate.' },
      { q: 'Do you run the ad campaigns too?', a: 'Our focus is creating the assets. If someone already manages your ad accounts, we’ll deliver creatives in the formats they need. If not, we’ll talk through the options.' },
      { q: 'Can you use our own photos and footage?', a: 'Yes — and we encourage it. Real images of your business build trust; AI helps us get more out of them.' },
      { q: 'How much content will we get?', a: 'That depends on your goals and budget. We agree a clear content plan and volume before we start.' },
    ],
    cta: {
      title: 'When did your business last post something worth stopping for?',
      text: 'In a free consultation, we’ll look at your current marketing and outline a realistic content plan.',
      button: 'Plan my content',
    },
    related: ['websites', 'review-automation', 'lead-reactivation'],
  },
];

export default services;
