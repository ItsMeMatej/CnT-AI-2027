import type { ServiceSlug } from '../../i18n/routes';

export interface Industry {
  id: string;
  name: string;
  hook: string;
  scene: string;
  problems: { title: string; text: string }[];
  improvements: { text: string; service: ServiceSlug }[];
  start: string;
  note?: string;
}

export default {
  meta: {
    title: 'Use Cases — How Businesses Like Yours Stop Losing Time and Customers',
    description:
      'Realistic examples for restaurants, clinics, real estate agencies, gyms, local service businesses and agencies: where each loses time and customers, and what fixes it.',
  },
  hero: {
    eyebrow: 'Use cases',
    title: 'Different industries. The same leaks.',
    lead: 'Every business loses opportunities in its own way — but the patterns repeat: slow replies, forgotten follow-ups, repetitive admin, invisible reputation. Find your industry and see where the biggest wins usually hide.',
  },
  jumpLabel: 'Jump to your industry',
  labels: {
    scene: 'A familiar evening',
    problems: 'Where it leaks',
    improvements: 'What we’d build',
    start: 'Where to start',
  },
  industries: [
    {
      id: 'restaurants',
      name: 'Restaurants & hospitality',
      hook: 'Your team is busiest at exactly the moment new guests are trying to reach you.',
      scene:
        'It’s Friday at 8pm. The kitchen is full, the floor is packed, and three messages asking about a table for tomorrow sit unread on Instagram. Two couples who loved their dinner leave without being asked for a review. The phone rings mid-service and nobody can pick it up.',
      problems: [
        { title: 'Booking requests during service', text: 'Messages and calls arrive at peak hours, when nobody can respond. Guests book somewhere else.' },
        { title: 'Great nights that never become reviews', text: 'Guests say it was wonderful at the table — and the moment passes.' },
        { title: 'Regulars who slowly stop coming', text: 'Nobody notices a regular has disappeared until months later.' },
        { title: 'The same update in five places', text: 'Menus, hours and specials changed by hand on the website, Google, Instagram and delivery apps.' },
      ],
      improvements: [
        { text: 'An assistant that answers questions and takes booking requests around the clock', service: 'ai-chatbots' },
        { text: 'Automatic review invitations after every visit or order', service: 'review-automation' },
        { text: 'Win-back messages for guests who haven’t visited in a while', service: 'lead-reactivation' },
        { text: 'Short videos of dishes and atmosphere, produced on a schedule', service: 'ai-video' },
      ],
      start: 'Review invitations and instant replies to booking questions. Both are focused, quick to set up and easy to measure.',
    },
    {
      id: 'clinics',
      name: 'Clinics & dental practices',
      hook: 'Every empty appointment slot is time you pay for and can never sell again.',
      scene:
        'Reception is checking in a patient, answering the phone and replying to a booking email — all at once. A patient who was due for a check-up six months ago hasn’t been reminded. Someone cancels tomorrow’s appointment, and the slot stays empty because nobody has time to call the waiting list.',
      problems: [
        { title: 'An overloaded front desk', text: 'Booking calls, reminders and routine questions compete with patients standing at reception.' },
        { title: 'No-shows and late cancellations', text: 'Missed appointments leave gaps that are hard to fill at short notice.' },
        { title: 'Recalls that never happen', text: 'Patients due for check-ups or follow-up treatment aren’t reminded consistently.' },
        { title: 'Paperwork before and after visits', text: 'Forms and records typed in by hand, often twice.' },
      ],
      improvements: [
        { text: 'Automatic appointment reminders and confirmations', service: 'workflow-automation' },
        { text: 'Recall messages for check-ups and follow-up treatments', service: 'lead-reactivation' },
        { text: 'A website assistant for opening hours, services and booking requests', service: 'ai-chatbots' },
        { text: 'Consistent post-visit review invitations', service: 'review-automation' },
      ],
      start: 'Reminders and recall messages — they protect revenue that’s already in your calendar.',
      note: 'Patient data needs extra care. Systems are designed around your data-protection obligations, and medical questions are always referred to your staff.',
    },
    {
      id: 'real-estate',
      name: 'Real estate agencies',
      hook: 'In property, the first agent to respond often wins the conversation.',
      scene:
        'A portal enquiry arrives on Sunday afternoon about a flat you listed on Friday. Your agent is at a viewing. By the time they call back, the buyer has already booked viewings with two other agencies. Meanwhile, hundreds of past enquiries haven’t been contacted since the day they came in.',
      problems: [
        { title: 'Slow response to portal enquiries', text: 'Leads arrive from several portals and channels while agents are out at viewings.' },
        { title: 'Time spent on the wrong leads', text: 'Agents spend hours on calls with people who aren’t ready, can’t afford it, or want something else.' },
        { title: 'A database of forgotten contacts', text: 'Past buyers, sellers and enquirers who could become clients again — or refer someone who will.' },
        { title: 'Listing admin', text: 'Descriptions, photos and details re-entered across portals and your website.' },
      ],
      improvements: [
        { text: 'An AI chatbot that replies instantly and asks the qualifying questions', service: 'ai-chatbots' },
        { text: 'Automatic follow-up until a lead books a viewing or says no', service: 'ai-chatbots' },
        { text: 'Automatic routing of each lead to the right agent', service: 'workflow-automation' },
        { text: 'Property videos and listing content produced faster', service: 'ai-video' },
      ],
      start: 'Instant response and follow-up on portal enquiries — the place where speed matters most.',
    },
    {
      id: 'fitness',
      name: 'Gyms & fitness',
      hook: 'Getting members through the door is hard. Keeping them is where the business is.',
      scene:
        'A member who used to train four times a week hasn’t checked in for three weeks. Nobody notices. Next month, they cancel. Meanwhile, a dozen people who asked about prices last month were sent a price list and never heard from you again.',
      problems: [
        { title: 'Members drifting away unnoticed', text: 'Attendance drops long before a cancellation — but nobody is watching.' },
        { title: 'Trial and enquiry leads left cold', text: 'People who asked about prices or came for a trial never get a follow-up.' },
        { title: 'The same questions all day', text: 'Prices, class times, parking, freezing a membership — answered again and again.' },
        { title: 'Content that depends on spare time', text: 'Social media goes quiet whenever the team is busy coaching.' },
      ],
      improvements: [
        { text: 'Review requests to every member, at the right moment', service: 'review-automation' },
        { text: 'An AI chatbot for prices, timetables and sign-ups, with follow-up for trial visitors', service: 'ai-chatbots' },
        { text: 'Win-back messages for members whose attendance has dropped', service: 'lead-reactivation' },
        { text: 'Consistent short-form video for your social channels', service: 'ai-video' },
      ],
      start: 'Consistent review requests — gyms see members every week, which makes them ideal for building a strong Google reputation — then follow-up on trials and price enquiries.',
    },
    {
      id: 'local-services',
      name: 'Local service businesses',
      hook: 'When you’re on the job, you can’t answer the phone. That’s exactly when new jobs call.',
      scene:
        'You’re under a sink, up a ladder or halfway through a client’s haircut when the phone rings. You can’t answer. The caller doesn’t leave a voicemail — they ring the next number on Google. In the evening, you sit down to write quotes and invoices instead of resting.',
      problems: [
        { title: 'Missed calls while working', text: 'New customers call while your hands are busy, then move on to the next name.' },
        { title: 'Quotes sent and forgotten', text: 'Customers who asked for a price never hear from you again unless they chase you.' },
        { title: 'Evenings lost to admin', text: 'Quotes, invoices, scheduling and reminders — after a full working day.' },
        { title: 'Reviews left to luck', text: 'Happy customers rarely post a review unless they’re asked at the right time.' },
      ],
      improvements: [
        { text: 'An automatic text-back for missed calls, with a link to book or describe the job (where your phone setup allows)', service: 'workflow-automation' },
        { text: 'Quote follow-ups that run without you remembering', service: 'ai-chatbots' },
        { text: 'Review requests sent the moment a job is marked complete', service: 'review-automation' },
        { text: 'A simple website that turns local searches into enquiries', service: 'websites' },
      ],
      start: 'Missed-call text-back and automatic review requests — small systems with a direct effect on jobs won.',
    },
    {
      id: 'agencies',
      name: 'Marketing & digital agencies',
      hook: 'You build growth for your clients. Your own operations are usually last in line.',
      scene:
        'An account manager spends Monday morning pulling numbers from five platforms into a client report. A new client’s onboarding drags on for a week of back-and-forth emails. Every campaign waits on design and video. And your own prospects go cold because everyone’s busy with client work.',
      problems: [
        { title: 'Manual client reporting', text: 'Hours every month pulling data from ad platforms, analytics and social tools.' },
        { title: 'Slow, inconsistent onboarding', text: 'Access, assets and information collected from new clients by email.' },
        { title: 'Creative bottlenecks', text: 'Campaigns wait on design and video resources.' },
        { title: 'Your own pipeline going cold', text: 'Busy serving clients, follow-up on your own prospects slips.' },
      ],
      improvements: [
        { text: 'Automated reporting pipelines and client dashboards', service: 'custom-apps' },
        { text: 'Onboarding workflows that collect everything in one place', service: 'workflow-automation' },
        { text: 'AI-assisted creative production for campaigns and testing', service: 'ai-video' },
        { text: 'Lead capture and follow-up for your own prospects', service: 'ai-chatbots' },
      ],
      start: 'Automated client reporting — it frees senior time every single month.',
    },
  ] as Industry[],
  other: {
    title: 'Don’t see your industry?',
    text: 'The patterns are the same almost everywhere: enquiries, follow-ups, admin, reputation and visibility. If customers contact your business, there’s very likely something worth improving — and the consultation is where we find it.',
  },
  cta: {
    title: 'See what this would look like in your business',
    text: 'Every example above comes down to the same question: where is this business losing time or customers? Let’s answer it for yours.',
  },
};
