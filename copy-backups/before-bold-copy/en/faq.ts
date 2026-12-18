/** Frequently asked questions, grouped by category. `id` is used for anchors and homepage selection. */
export interface FaqItem {
  id: string;
  q: string;
  a: string;
}

export default {
  meta: {
    title: 'Frequently Asked Questions',
    description:
      'Straight answers about cost, payment, the money-back guarantee, 48-hour implementation, compatibility with your software, Google review rules, data privacy and support.',
  },
  hero: {
    eyebrow: 'FAQ',
    title: 'Good questions deserve straight answers.',
    lead: 'Everything business owners usually ask before booking a consultation. If yours isn’t here, ask us directly — that’s what the consultation is for.',
  },
  categories: [
    {
      id: 'fit',
      title: 'Is this right for us?',
      items: [
        {
          id: 'right-for-me',
          q: 'Is this actually right for a business like mine?',
          a: 'If customers find you online, contact you before they buy, or come back when they’re reminded — very likely. We don’t start with technology; we start with where your business loses reviews, enquiries, customers or time. Sometimes the best fix is a simple automation with no AI at all. If we don’t think we can help, we’ll say so.',
        },
        {
          id: 'too-small',
          q: 'Is my business too small for this?',
          a: 'Usually it’s the opposite. In a small team, every missed enquiry and every hour of admin hurts more. Focused systems can be small, affordable and still make a noticeable difference.',
        },
        {
          id: 'replace-staff',
          q: 'Will automation replace my staff?',
          a: 'That isn’t the goal. The aim is to remove the repetitive work that keeps your people away from customers — so the same team can handle more, with less stress.',
        },
        {
          id: 'who',
          q: 'What kinds of businesses do you work with?',
          a: 'Mostly businesses that depend on customer trust and fast responses: restaurants and hospitality, clinics and dental practices, real estate agencies, gyms and studios, local service businesses and agencies. The same problems appear in many other industries too.',
        },
      ],
    },
    {
      id: 'cost',
      title: 'Cost & payment',
      items: [
        {
          id: 'cost',
          q: 'How much does it cost?',
          a: 'It depends on what we build, so we don’t publish one price for everything. After a free consultation you get a clear, fixed proposal with scope, price and timeline — no open-ended hourly bills. Many systems start small and focused, and you’ll always know the cost before any work begins.',
        },
        {
          id: 'payment',
          q: 'Do I really not pay until I’ve seen it working?',
          a: 'Yes. We agree what we’ll build, we build it, and we show you the working product. You evaluate it. If you approve it, you pay. If you don’t like it, you don’t pay at all.',
        },
        {
          id: 'money-back',
          q: 'What happens if something stops working after I’ve paid?',
          a: 'We stand behind our work with a money-back guarantee: if the solution doesn’t meet the functionality and performance criteria we agreed for your project, your investment is protected. The exact criteria and terms are agreed in writing for each project before work starts. (This is separate from the approval step — you only pay in the first place once you’ve approved the working system.)',
        },
        {
          id: 'guarantee-results',
          q: 'Do you guarantee a number of reviews, leads or sales?',
          a: 'No — and be careful with anyone who does. We guarantee that the system does what we agreed it would do. Results like review counts and revenue depend on your customers, your market and your service. We share real results when clients allow us to, and we set ambitious targets — such as doubling your genuine review count — but they are targets, not promises.',
        },
        {
          id: 'consultation',
          q: 'What does the free consultation include?',
          a: 'A focused conversation about how your business runs: where enquiries come from, how customers are followed up and asked for feedback, and where time goes. You leave with a clear view of your biggest opportunities — useful whether or not you work with us.',
        },
      ],
    },
    {
      id: 'implementation',
      title: 'Timing & complexity',
      items: [
        {
          id: 'fast',
          q: 'Can you really build it in 48 hours?',
          a: 'For standard automations, yes — they’re designed to be ready within 48 hours once the scope is agreed and we have the access and materials we need (for example, logins to the tools involved, your approved wording and your Google review link). Larger custom applications and integrations get their own timeline, which we agree with you up front.',
        },
        {
          id: 'complex',
          q: 'Will this be complicated for my team?',
          a: 'It shouldn’t be — that’s our job. Most systems run in the background. Where your team does interact with something, we keep it simple, show them how it works and write it down.',
        },
        {
          id: 'involvement',
          q: 'How much of my time will it take?',
          a: 'Mostly at the start: a consultation, a few answers about how things work today, and access to the tools involved. After that, your input is mainly reviewing and approving what we build.',
        },
        {
          id: 'start-small',
          q: 'Can we start with just one thing?',
          a: 'Yes — and we usually recommend it. Start with the system that has the clearest impact (often review growth or enquiry follow-up), see it working, then expand.',
        },
      ],
    },
    {
      id: 'technology',
      title: 'Compatibility, data & rules',
      items: [
        {
          id: 'compatible',
          q: 'Will it work with the software we already use?',
          a: 'In most cases, yes. We connect to common booking, CRM, email, messaging and accounting tools. Where a tool doesn’t allow connections, we’ll find a practical workaround or tell you honestly.',
        },
        {
          id: 'reviews-allowed',
          q: 'Is it allowed to ask customers for Google reviews automatically?',
          a: 'Yes. Google allows businesses to ask customers for reviews. What it doesn’t allow is fake reviews, rewarding customers for reviews, or asking only the customers you expect to be happy (“review gating”). Our systems ask every customer the same way — which keeps you within the rules and keeps your reputation credible.',
        },
        {
          id: 'chatbot-wrong',
          q: 'What if the AI chatbot gives a wrong answer?',
          a: 'It only answers from information you’ve approved, and we test it with real questions before launch. When it isn’t sure, it says so and passes the conversation to a person instead of guessing.',
        },
        {
          id: 'data',
          q: 'What about our data and our customers’ privacy?',
          a: 'We only use the data a system genuinely needs, use reputable platforms, respect opt-outs, and agree in writing how data is stored and who can access it. Contacting past customers is done only where you have a genuine relationship and an appropriate basis to contact them.',
        },
      ],
    },
    {
      id: 'after',
      title: 'Support & maintenance',
      items: [
        {
          id: 'maintenance',
          q: 'Who looks after it once it’s live?',
          a: 'We monitor what we build, fix issues, and refine it as your business changes. Ongoing support is agreed in your proposal, so you know exactly what’s included.',
        },
        {
          id: 'ownership',
          q: 'Who owns what you build?',
          a: 'Ownership, access and hosting are agreed in writing before any work starts. You’ll never be locked out of your own data.',
        },
        {
          id: 'change',
          q: 'What if our process changes later?',
          a: 'That’s normal. Systems are built to be adjusted, and small changes are usually quick.',
        },
      ],
    },
  ],
  cta: {
    title: 'Still have a question?',
    text: 'Ask it in a free consultation — or call us directly. Straight answers, no obligation.',
  },
};
