/** Homepage copy. Sections appear in this order. */
export default {
  meta: {
    title: 'CnT AI — More Google Reviews, More Leads, Less Manual Work',
    description:
      'CnT AI builds review growth, AI chatbot, follow-up, reactivation and custom automation systems for businesses. Ready in as little as 48 hours — and you see it working before you pay.',
  },

  // 1 ── Hero
  /** Logo strip under the hero (logos: src/content/clients.ts). */
  clients: {
    label: 'Businesses and brands we’ve worked with',
    fallbackAlt: 'Client logo',
  },
  hero: {
    eyebrow: 'Business systems & automation · Skopje',
    titleA: 'Your competitors aren’t better than you.',
    titleB: 'They’re just easier to choose. We fix that.',
    lead:
      'Happy customers who leave without a review. Enquiries that wait until morning. Past customers who never hear from you again. Each one is a customer handed to a competitor. We build the systems that stop it — and you see them working before you pay a single euro.',
    stats: [
      { value: '260+', label: 'genuine five-star Google reviews for Powerhouse Gym in Detroit, in a little over four months' },
      { value: '48h', label: 'to a working standard automation, once scope and access are agreed' },
      { value: '€0', label: 'until you’ve seen it working and approved it' },
    ],
    visualLabel: 'Illustration: reviews, enquiries, follow-ups and past customers connected into one system around your business.',
    nodes: {
      hub: 'Your business',
      reviews: 'Reviews',
      chatbot: 'AI chatbot',
      followup: 'Follow-up',
      reactivation: 'Reactivation',
      automation: 'Automations',
      team: 'Your team',
    },
    toasts: [
      { icon: 'star', title: 'Review request sent', text: 'Right after the visit' },
      { icon: 'chat', title: 'Enquiry captured', text: 'Late evening, answered instantly' },
      { icon: 'refresh', title: 'Past customer re-engaged', text: 'Personal, relevant message' },
      { icon: 'bolt', title: 'Admin task done', text: 'No copy-paste required' },
    ],
  },

  // 2 ── The hidden cost
  problems: {
    eyebrow: 'The hidden cost',
    title: 'Most lost customers never complain. They just quietly go elsewhere.',
    lead: 'None of these feel like emergencies. That’s exactly why they keep happening — every day, in businesses that are genuinely good at what they do.',
    items: [
      { title: 'The happy customer nobody asked', text: 'They loved it. They said so at the counter. Then they left — and your Google profile never heard about it.', cost: 'Someone comparing you to a competitor with more reviews picks the competitor.', service: 'review-automation' },
      { title: 'The enquiry that arrived at 21:40', text: 'A message on your website or Instagram after closing. It gets answered the next morning — politely, and too late.', cost: 'By then they’ve booked with whoever replied first.', service: 'ai-chatbots' },
      { title: 'The quote that went quiet', text: 'You sent the price. They didn’t reply. Nobody followed up, because everybody was busy.', cost: 'The sale goes to the business that asked twice.', service: 'ai-chatbots' },
      { title: 'The customer list nobody uses', text: 'Hundreds of past customers and old leads, sitting in a spreadsheet or booking system. Nobody has contacted them in months.', cost: 'You paid to win them once — and now pay again to find new ones.', service: 'lead-reactivation' },
      { title: 'The afternoon lost to copy-paste', text: 'The same details typed into three systems. Reports assembled by hand. Bookings confirmed one by one.', cost: 'You’re paying skilled people to do work a system could do.', service: 'custom-apps' },
      { title: 'The question answered all day', text: 'Prices, opening hours, availability, “do you have parking?” — again and again, by whoever picks up.', cost: 'Your team spends its best hours repeating itself.', service: 'ai-chatbots' },
    ],
    urgency: {
      title: 'Every week you wait, a competitor gets a customer who should have been yours.',
      text: 'They’re already automating. You don’t need another month to think about it. You need it fixed.',
    },
  },

  // 2b ── Business efficiency assessment (interactive)
  assessment: {
    eyebrow: 'Free self-check · 60 seconds',
    title: 'Find out how many opportunities you’re missing.',
    lead: 'Answer six quick questions about how your business works today. We’ll show you where it’s most likely leaking — and which system to start with.',
    yes: 'Yes',
    no: 'No',
    questions: [
      { q: 'Do you ask every customer for a Google review, every time?', leakIf: 'no', area: 'review-automation' },
      { q: 'Are enquiries answered within minutes — including evenings and weekends?', leakIf: 'no', area: 'ai-chatbots' },
      { q: 'Does every quote or enquiry get at least two follow-ups?', leakIf: 'no', area: 'ai-chatbots' },
      { q: 'Have you contacted your past customers in the last six months?', leakIf: 'no', area: 'lead-reactivation' },
      { q: 'Does someone on your team re-type the same information into different tools?', leakIf: 'yes', area: 'custom-apps' },
      { q: 'Does your team answer the same customer questions many times a day?', leakIf: 'yes', area: 'ai-chatbots' },
    ],
    progress: '{n} of {total} answered',
    resultTitleNone: 'You’re ahead of most businesses.',
    resultTextNone: 'Your basics look covered. There may still be time to save in less obvious places — a short conversation usually finds them.',
    resultTitle: 'Possible leaks found: {n} of 6',
    resultText: 'Based on your answers, this is where your business is most likely losing customers, reputation or time. Start with the first one — it’s usually the quickest win.',
    areas: {
      'review-automation': { title: 'Google reviews', text: 'Happy customers are leaving without being asked.' },
      'ai-chatbots': { title: 'Enquiries & follow-up', text: 'Interested people wait too long, or never hear back.' },
      'lead-reactivation': { title: 'Past customers', text: 'A list you’ve already paid for is going unused.' },
      'custom-apps': { title: 'Manual work', text: 'Your team spends hours on work a system could do.' },
    },
    cta: 'Get my free business assessment',
    reset: 'Start again',
    note: 'Your answers stay in your browser. Nothing is sent or stored.',
  },

  // 3 ── Review growth (flagship)
  reviews: {
    eyebrow: 'Flagship · Google Review Growth Automation',
    title: 'Which one would you call? So would your customers.',
    lead: 'People compare you on Google before they ever contact you. The business with more recent, genuine reviews looks like the safe choice — and gets the call. If that isn’t you, you’re losing customers you never even see.',
    problem: 'You already have the happy customers. You’re just not asking them — not every time. That stops now: every customer is asked, at the right moment, automatically. Your next 100 reviews will not depend on someone remembering.',
    benefits: [
      'A stronger, more credible Google reputation',
      'More genuine reviews, collected consistently',
      'More trust from people who’ve never met you',
      'More reasons for prospects to choose you over competitors',
      'No dependence on staff remembering to ask',
      'A review process that runs every day, not every now and then',
    ],
    steps: [
      { title: 'A customer completes a purchase or visit', text: 'The system knows a real customer has just been served.' },
      { title: 'A request is sent at the right moment', text: 'A short, friendly message by SMS, email or WhatsApp — while the experience is fresh.' },
      { title: 'Leaving a review takes seconds', text: 'One tap opens your Google review page. No apps, no accounts to create.' },
      { title: 'Your reputation grows consistently', text: 'Week after week, genuine reviews keep arriving — instead of the occasional one.' },
    ],
    target: 'It’s already working for others: Powerhouse Gym in Detroit collected 260+ genuine five-star reviews in a little over four months. Our target with every client is to double their genuine review count. We won’t pretend anyone can guarantee a number — what we guarantee is that you see it working before you pay.',
    ethics: 'Every customer gets the same invitation. No fake reviews, no rewards for positive reviews, no filtering out customers who might be unhappy — which keeps you within Google’s rules and keeps your reputation worth trusting.',
    cta: 'Get my reviews growing',
    more: 'See exactly how it works',
  },

  // 4 ── Lead generation (AI chatbots + follow-up)
  leads: {
    eyebrow: 'Automated lead generation & follow-up',
    title: 'Someone wants to buy from you right now. Will they get an answer — or your competitor’s?',
    lead: 'Most businesses don’t lose leads because of price. They lose them to silence — slow replies, missed messages and follow-ups that never happen. We build complete lead-conversion systems, not just a chat window.',
    journeyTitle: 'From first visit to booked customer',
    journey: [
      { title: 'A visitor arrives on your website', text: 'At 14:00 or at 23:00 — it doesn’t matter.' },
      { title: 'Your AI chatbot answers immediately', text: 'Prices, availability, services — from information you’ve approved.' },
      { title: 'It captures details and understands the need', text: 'Name, contact, what they’re looking for, and how soon.' },
      { title: 'You receive a qualified enquiry', text: 'Passed to the right person, with the full conversation attached.' },
      { title: 'Automatic follow-up keeps it moving', text: 'Polite, well-timed messages until there’s a clear answer.' },
    ],
    chatbotTitle: 'What your AI chatbot does',
    chatbot: [
      'Talks to website visitors the moment they arrive',
      'Answers common questions accurately',
      'Captures contact details',
      'Qualifies enquiries with the right questions',
      'Understands what each visitor needs',
      'Identifies the people ready to buy',
      'Works when your team can’t — evenings, weekends, holidays',
      'Hands over to the right person on your team',
      'Connects to automated outreach and follow-up',
    ],
    followTitle: 'Automated outreach & follow-up',
    follow: ['Instant responses to new enquiries', 'Follow-up sequences that stop when they reply', 'Lead qualification and routing', 'Nobody interested is ever forgotten'],
    outcomes: ['Faster responses', 'Enquiries captured after hours', 'Fewer missed opportunities', 'A better first impression', 'More consistent conversion'],
    quote: 'Your website shouldn’t just answer questions. It should help bring in customers.',
    cta: 'See your automation in action',
  },

  // 5 ── Customer reactivation
  reactivation: {
    eyebrow: 'Customer reactivation',
    title: 'Your next customers are already in your database. Stop ignoring them.',
    lead: 'Before spending more money finding new customers, look at the ones you’ve already won. Past customers know you, trust you and have bought from you before. Many of them simply haven’t heard from you in a long time.',
    question: 'How many customers haven’t heard from your business in the last six months?',
    why: [
      { title: 'They already know you', text: 'No introduction needed. A relevant message from a familiar business is far more welcome than an ad from a stranger.' },
      { title: 'You’ve already paid to win them', text: 'Reconnecting with existing contacts is often more economical than constantly buying new attention.' },
      { title: 'Timing creates the sale', text: 'A reminder at the right moment — a service due, a season starting, a relevant offer — brings people back.' },
    ],
    visual: {
      listTitle: 'Your existing contacts',
      groups: ['Bought once, never returned', 'Asked for a price, never booked', 'Regulars who’ve gone quiet', 'Old leads from past campaigns'],
      messageTitle: 'Personalised, relevant message',
      message: '“Hi Ana — it’s been a while since your last visit. We’ve just opened new January slots and thought of you…”',
      outcomeTitle: 'Replies go straight to your team',
    },
    respect: 'Respectful by design: we only contact people you have a genuine relationship with, honour opt-outs immediately and follow applicable communication and data-protection rules.',
    cta: 'Look at my customer list',
  },

  // 6 ── Custom solutions
  custom: {
    eyebrow: 'Custom automations & applications',
    title: 'If it eats hours every week, it shouldn’t be done by hand.',
    lead: 'Tell us what wastes your team’s time. We’ll investigate it and build a system to handle it. We don’t sell predefined packages — we look at how your business actually works and build around that.',
    examplesTitle: 'Things we’re regularly asked to fix',
    examples: ['Manual data entry', 'Spreadsheet chaos', 'Report preparation', 'Repetitive admin', 'Bookings and requests', 'Document processing', 'Disconnected software', 'Repetitive customer emails'],
    compare: {
      manualTitle: 'Done manually',
      autoTitle: 'With a custom system',
      rows: [
        { manual: 'Details re-typed into three tools', auto: 'Entered once, synced everywhere' },
        { manual: 'Monday morning spent building the report', auto: 'Report ready before anyone arrives' },
        { manual: '“Which spreadsheet is the latest one?”', auto: 'One shared, reliable source of truth' },
        { manual: 'Mistakes found by the customer', auto: 'Checks built into the process' },
      ],
    },
    promise: 'If a repetitive process exists in your business, we can investigate it and tell you honestly whether automation or a custom application will solve it — and what it would take.',
    cta: 'See what we can automate in your business',
  },

  // 8 ── How it works
  process: {
    eyebrow: 'How it works',
    title: 'Five steps. You pay only after you’ve seen it work.',
    lead: 'A clear, low-risk path from your first conversation to a working system.',
    steps: [
      { title: 'Discover', text: 'A free consultation about how your business runs and where it’s losing customers or time.' },
      { title: 'Design', text: 'We agree exactly what we’ll build, what it should achieve and how we’ll measure it.' },
      { title: 'Build', text: 'We build it — standard automations in as little as 48 hours.' },
      { title: 'Demonstrate', text: 'You see the working system and evaluate it. Don’t approve it? You don’t pay.' },
      { title: 'Launch', text: 'We switch it on, monitor it and refine it as your business changes.' },
    ],
    payBadge: 'You pay here — only if you approve',
  },

  // 9 ── Who we help
  industries: {
    eyebrow: 'Who we help',
    title: 'Built for businesses that live on customer trust',
    lead: 'If people compare you online, message you before they buy and come back when they’re reminded, these systems were made for you.',
    items: [
      { id: 'restaurants', name: 'Restaurants & hospitality', win: 'Reviews after every visit, instant booking replies', icon: 'star' },
      { id: 'clinics', name: 'Clinics', win: 'Fewer no-shows, patients reminded to return', icon: 'calendar' },
      { id: 'clinics', name: 'Dental practices', win: 'Recall reminders and steady review growth', icon: 'shield' },
      { id: 'real-estate', name: 'Real estate', win: 'Every enquiry answered and qualified fast', icon: 'compass' },
      { id: 'fitness', name: 'Gyms & fitness', win: 'Reviews, trial follow-up and member win-back', icon: 'bolt' },
      { id: 'local-services', name: 'Local services', win: 'Quotes followed up, jobs booked faster', icon: 'wrench' },
      { id: 'agencies', name: 'Agencies', win: 'Client reporting and admin on autopilot', icon: 'layers' },
    ],
    cta: 'See examples from your industry',
  },

  // 11 ── FAQ
  faq: {
    eyebrow: 'Questions',
    title: 'The questions owners ask before they start',
    lead: 'Straight answers about cost, timing, complexity, compatibility, payment and support.',
    ids: ['cost', 'payment', 'money-back', 'fast', 'complex', 'compatible', 'maintenance', 'reviews-allowed'],
  },

  // 12 ── Final CTA
  final: {
    eyebrow: 'Free consultation',
    title: 'Stop handing customers to your competitors.',
    text: 'One conversation. We’ll show you exactly where you’re losing reviews, enquiries and customers — and what we’d fix first. You pay nothing until you’ve seen it working.',
  },
};
