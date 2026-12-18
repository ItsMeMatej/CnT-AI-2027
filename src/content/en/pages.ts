/** Copy for shared sections (promises, campaign, proof) and the services overview, Why Us, About, Results, Contact and 404 pages. */
export default {
  // ─────────────────────────────────────────────────────────── How we work (promises)
  promises: {
    eyebrow: 'Our promise',
    title: 'Don’t pay for promises. Pay for what you’ve seen working.',
    lead: 'Most agencies want your money first. We build it, show it to you working, and only then do you decide. That’s how sure we are of our work.',
    fast: {
      label: '{hours}-hour implementation',
      title: 'From idea to working automation in as little as {hours} hours.',
      text: 'Businesses shouldn’t wait months for a simple problem to be solved. Our standard automations are designed to be ready within {hours} hours.',
      fine: 'Applies to eligible standard automations once the scope is agreed and we have the access and materials we need. Larger applications and integrations get their own timeline, agreed with you up front.',
    },
    demo: {
      label: 'See it before you pay',
      title: 'See it working before you spend a single euro.',
      text: 'We want you to see the actual solution, not just listen to a sales pitch. We build what we’ve agreed on, show you the working product, and let you evaluate it. If you don’t approve it, you don’t pay.',
      steps: ['We understand the problem', 'We build the agreed solution', 'You see it working', 'You evaluate it', 'Approve it → you pay', 'Don’t like it → you pay nothing'],
    },
    moneyBack: {
      label: 'Money-back guarantee',
      title: 'After you pay, your investment is still protected.',
      text: 'If the solution doesn’t meet the functionality and performance criteria we agreed for your project, we stand behind our work with a money-back guarantee.',
      termsPending: 'The exact criteria and terms are agreed in writing for each project, before any work starts.',
      conditionsLabel: 'Terms',
      termsLink: 'Read the full terms',
    },
    difference: 'The difference: approval happens before you pay. The money-back guarantee protects you after.',
    never: 'What we never promise: a specific revenue figure, a specific number of reviews, or a first-place ranking on Google. Nobody honest can.',
  },

  // ─────────────────────────────────────────────────────────── Guarantee block (homepage, reviews, service pages)
  guarantee: {
    eyebrow: 'The CnT AI guarantee',
    title: 'See it working — or you don’t pay. Simple.',
    points: ['We build it first', 'You see it working', 'No approval, no payment'],
    fine: 'After payment, a money-back guarantee covers the functionality and performance criteria we agree in writing for your project. We never guarantee Google rankings, review counts or revenue — nobody honest can.',
    cta: 'Book my free consultation',
  },

  // ─────────────────────────────────────────────────────────── New Year campaign
  campaign: {
    /** The deadline as shown on the site: day, month, year separated by spaces. */
    deadline: '31 December 2026',
    badge: 'New Year offer',
    barLabel: 'Limited-time offer',
    barText: 'Start 2027 with a stronger Google reputation — New Year offer on Review Growth Automation, available until {date}.',
    barShort: 'New Year offer · until {date}',
    barCta: 'Claim the offer',
    dismiss: 'Dismiss offer announcement',
    eyebrow: 'New Year offer · until {date}',
    title: 'Your competitors are building their reputation. What are you waiting for?',
    lead: 'If you’re comfortable staying hidden online while competitors get noticed, you can keep doing what you’re doing. But if you want more people to discover your business, trust it and choose it over the alternatives, now is the time to act.',
    points: [
      'Every day without a consistent review process is another day of happy customers leaving without a word.',
      'More genuine reviews help people trust you — and help you compete when they compare.',
      'Start the new year with the system running, instead of planning to start “sometime in spring”.',
    ],
    deadlineLabel: 'Available until',
    detailsLabel: 'What’s included',
    detailsPending: 'Ask us for the details of the New Year offer in your free consultation — we’ll tell you exactly what it includes for your business.',
    cta: 'Claim the New Year offer',
    secondary: 'See how review growth works',
    fine: 'Reviews strengthen reputation and how competitive you look, but Google rankings depend on many factors. We never promise a specific position.',
  },

  // ─────────────────────────────────────────────────────────── Shared proof copy
  proof: {
    resultEyebrow: 'Real client result',
    resultCaption: 'Powerhouse Gym, Detroit. More than 260 five-star Google reviews in a little over four months — collected through a consistent, automated review-request system.',
    resultHow: 'What changed wasn’t the gym. It was the asking. Automation turned “we should ask for reviews” from something staff occasionally remembered into something that happened for every customer, every time.',
    highlights: {
      'gym-reviews': { client: 'Powerhouse Gym, Detroit', unit: 'five-star Google reviews', period: 'in a little over four months' },
    } as Record<string, { client: string; unit: string; period: string }>,
    resultNote: 'Real client result, shared with the owner’s permission. Every business is different; this is not a guaranteed outcome.',
    caseLink: 'Read the Powerhouse Gym case study',
  },

  // ─────────────────────────────────────────────────────────── Services overview
  services: {
    meta: {
      title: 'Services — Reviews, Lead Conversion, Reactivation & Custom Automation',
      description:
        'Google review growth, AI chatbots and lead follow-up, customer reactivation and custom automations — each built around a business result, ready fast, and shown working before you pay.',
    },
    hero: {
      eyebrow: 'Services',
      title: 'We don’t sell tools. We fix what’s costing you customers.',
      lead: 'Four core systems cover the places most businesses lose the most: their reputation, their enquiries, their past customers and their team’s time. Everything else we build supports those.',
    },
    primaryEyebrow: 'Core systems',
    primaryTitle: 'Where most businesses lose the most',
    moreEyebrow: 'Also from CnT AI',
    moreTitle: 'Supporting services',
    moreLead: 'Useful on their own, and even more useful connected to the systems above.',
    finder: {
      eyebrow: 'Not sure where to start?',
      title: 'Start with the symptom you recognise',
      lead: 'Pick the sentence that sounds most like your business. That’s usually where the biggest opportunity is.',
    },
    together: {
      eyebrow: 'Better together',
      title: 'One connected system, not seven separate tools',
      lead: 'The real value appears when the pieces connect. Someone finds you through your reviews, asks a question, gets an instant answer, is followed up, becomes a customer — and is invited to leave a review that brings in the next one.',
      steps: [
        { label: 'Found', text: 'Genuine reviews put you ahead when people compare' },
        { label: 'Answered', text: 'A chatbot replies instantly, at any hour' },
        { label: 'Captured', text: 'Contact details and needs are recorded' },
        { label: 'Followed up', text: 'Every lead gets a proper chance to say yes' },
        { label: 'Served', text: 'Admin runs in the background while your team serves' },
        { label: 'Invited back', text: 'Every customer is asked for feedback — and reminded you exist' },
      ],
    },
    cta: {
      title: 'Not sure which of these you need?',
      text: 'That’s what the free consultation is for. We’ll look at your business and tell you which system would make the biggest difference first — or whether you need any of them at all.',
    },
  },

  // ─────────────────────────────────────────────────────────── Why us
  whyUs: {
    meta: {
      title: 'Why CnT AI — Built Fast, Shown First, Paid Only on Approval',
      description:
        'We find what’s holding your business back, build a practical system around it, and show it working before you pay. Standard automations ready in as little as 48 hours.',
    },
    hero: {
      eyebrow: 'Why CnT AI',
      title: 'We don’t sell AI. We sell a business that runs better.',
      lead: 'There’s no shortage of companies promising to “transform your business”. Most start with the technology and look for somewhere to put it. We start with what’s costing you customers and time, build a fix around it — and let you see it working before you pay.',
    },
    compare: {
      eyebrow: 'A different way of working',
      title: 'The usual agency approach versus ours',
      colTopic: 'Topic',
      colA: 'The usual approach',
      colB: 'How CnT AI works',
      rows: [
        { label: 'Starting point', a: 'A platform or package to sell', b: 'Your business, your customers, your bottlenecks' },
        { label: 'Timeline', a: 'Weeks of meetings before anything exists', b: 'Standard automations ready in as little as 48 hours' },
        { label: 'When you pay', a: 'Up front, for a promise', b: 'After you’ve seen it working and approved it' },
        { label: 'If it doesn’t work', a: 'Your problem', b: 'Money-back guarantee on the criteria we agreed' },
        { label: 'Recommendation', a: 'More technology', b: 'The smallest change with the biggest effect — sometimes no AI at all' },
        { label: 'After launch', a: 'Over to you', b: 'Monitored, refined and supported' },
      ],
    },
    principles: {
      eyebrow: 'What we believe',
      title: 'Six principles behind everything we build',
      items: [
        { title: 'Outcomes before tools', text: 'We judge our work by what changes in your business — reviews collected, enquiries answered, customers won back, hours returned.' },
        { title: 'Show, don’t pitch', text: 'A working system is more convincing than any presentation. That’s why you see it before you pay.' },
        { title: 'Speed is a feature', text: 'A simple problem shouldn’t take months. Every week of waiting is another week of the same losses.' },
        { title: 'Built around your business', text: 'We design around your processes, your customers and the tools your team already uses.' },
        { title: 'Direct access', text: 'You work with the people who design and build your system. No chain of account managers.' },
        { title: 'Honest advice', text: 'If something isn’t worth automating, we’ll say so. If a cheaper off-the-shelf tool does the job, we’ll recommend it.' },
      ],
    },
    decide: {
      eyebrow: 'How we decide what to automate',
      title: 'Not everything should run on autopilot',
      lead: 'Knowing what to leave alone matters as much as knowing what to automate. This is the test we apply to every task.',
      automateTitle: 'Automate it when…',
      automate: ['It happens often', 'It follows clear rules', 'Speed matters to the customer', 'Mistakes are common or costly', 'It pulls skilled people away from skilled work'],
      humanTitle: 'Keep it human when…',
      human: ['It needs judgement or empathy', 'The relationship is the product', 'It’s rare, or different every time', 'A mistake would damage trust'],
    },
    commitmentEyebrow: 'Our promise',
    cta: {
      title: 'See how we’d approach your business',
      text: 'Book a free consultation. We’ll point out where we see the biggest opportunity and tell you honestly what we’d build — and what we wouldn’t.',
    },
  },

  // ─────────────────────────────────────────────────────────── About
  about: {
    meta: {
      title: 'About CnT AI — Business Improvement & Automation, Skopje',
      description:
        'CnT AI is a Skopje-based business improvement and automation company. We find what’s holding a business back, build a system around it, and show it working before the client pays.',
    },
    hero: {
      eyebrow: 'About CnT AI',
      title: 'For businesses that are great at what they do — and stretched by everything around it.',
      lead: 'CnT AI is a business improvement and automation company based in Skopje, North Macedonia. We help businesses get more from the customers they already have, capture more new opportunities, and stop wasting time on work that can run on its own.',
    },
    story: {
      eyebrow: 'Why we exist',
      title: 'Most owners already know technology could help. That’s not the hard part.',
      paragraphs: [
        'The hard part is working out exactly where it would help, building it properly, and making sure it keeps working when nobody’s watching.',
        'Too often, the alternative is a software subscription nobody has time to set up, an automation that breaks after a month, or a long project that creates more work than it removes.',
        'CnT AI exists to do the opposite: find the specific places a business is losing reviews, enquiries, customers or hours — build a fix quickly — and let the owner see it working before they pay a single euro.',
      ],
    },
    philosophy: 'Businesses shouldn’t need more employees, more hours or more complicated software just to keep up with their daily operations.',
    philosophyFollow: 'The right systems should do the repetitive work, stop opportunities slipping through the cracks, and make the whole business run more smoothly.',
    pillars: {
      eyebrow: 'What we do',
      title: 'Three things, done properly',
      items: [
        { title: 'Get more from existing customers', text: 'Consistent review requests and well-timed reactivation turn the customers you already have into reputation and repeat sales.', services: ['review-automation', 'lead-reactivation'] },
        { title: 'Capture more new opportunities', text: 'AI chatbots, instant replies and automatic follow-up, so interested people don’t slip away.', services: ['ai-chatbots', 'websites'] },
        { title: 'Remove repetitive work', text: 'Custom automations and applications that give your team its hours back.', services: ['custom-apps', 'workflow-automation'] },
      ],
    },
    how: {
      eyebrow: 'How we work with clients',
      title: 'What working with us feels like',
      items: [
        { title: 'Fast', text: 'Standard automations ready in as little as 48 hours, once scope and access are in place.' },
        { title: 'Risk-free to try', text: 'You see the working result before paying. No approval, no payment.' },
        { title: 'In plain language', text: 'No jargon. If we can’t explain it simply, we shouldn’t build it.' },
        { title: 'For the long run', text: 'We stay involved after launch, refining what we built as your business changes.' },
      ],
    },
    location: {
      eyebrow: 'Where we are',
      title: 'Based in Skopje. Working wherever your business is.',
      text: 'We meet clients in person in Skopje and can work remotely with businesses elsewhere. Most of what we build can be designed, implemented and supported online.',
    },
    teamEyebrow: 'The team',
    teamTitle: 'The people you’ll work with',
    cta: {
      title: 'Let’s talk about your business',
      text: 'Tell us what’s slowing you down. We’ll tell you honestly whether — and how — we can help.',
    },
  },

  // ─────────────────────────────────────────────────────────── Results
  /** Shared closing CTA for results/case-study pages. The Results page copy itself lives in case-studies.ts. */
  results: {
    cta: {
      title: 'Let’s find the opportunity worth measuring',
      text: 'In a free consultation, we’ll identify where your business is losing the most reviews, enquiries or time — and agree how we’d measure the improvement.',
    },
  },


  // ─────────────────────────────────────────────────────────── Contact
  contact: {
    meta: {
      title: 'Book a Free Consultation',
      description:
        'Tell us what’s slowing your business down and book a free, no-obligation consultation. See your system working before you pay. Based in Skopje — call +389 70 699 636.',
    },
    hero: {
      eyebrow: 'Free consultation',
      title: 'Let’s fix what’s slowing your business down.',
      lead: 'Tell us a little about your business and what you’d like to improve. We’ll reply personally to arrange a conversation — no sales script, no obligation, and nothing to pay until you’ve seen a working result.',
    },
    nextTitle: 'What happens next',
    next: [
      { title: 'You tell us what’s slowing you down', text: 'A few details in the form — or a call, if you prefer.' },
      { title: 'We find your biggest opportunity', text: 'A focused conversation about how your business runs today.' },
      { title: 'We build it — fast', text: 'Standard automations in as little as 48 hours, once scope and access are agreed.' },
      { title: 'You see it, then decide', text: 'Approve it and you pay. Don’t like it and you pay nothing.' },
    ],
    responsePrefix: 'We reply',
    directTitle: 'Prefer to talk directly?',
    phoneLabel: 'Call us',
    emailLabel: 'Email us',
    locationLabel: 'Location',
    bookingLabel: 'Pick a time directly',
    bookingText: 'See available times and book your consultation straight away.',
    expectTitle: 'What to expect from the consultation',
    expect: [
      'Questions about how your business actually runs',
      'An honest view of where you’re losing reviews, enquiries, customers or time',
      'Practical ideas you can use — even if you don’t hire us',
      'No pressure, no jargon, no obligation',
    ],
  },

  notFound: {
    meta: { title: 'Page not found', description: 'The page you were looking for doesn’t exist.' },
    eyebrow: 'Error 404',
    title: 'This page slipped through the cracks.',
    text: 'Ironically, that’s exactly the kind of thing we fix. Here are a few places that do exist:',
    home: 'Back to the homepage',
  },
};
