/** Text inside the illustrations (example screens). Everything here is illustrative, not client data. */
export default {
  compare: {
    query: 'gym near me',
    listLabel: 'Places',
    results: [
      { name: 'Peak Performance Gym', rating: '4.9', count: '312 reviews', meta: 'Gym · 1.4 km', latest: '“Great trainers, spotless place.” — 2 days ago', win: true },
      { name: 'Northside Fitness', rating: '4.2', count: '14 reviews', meta: 'Gym · 1.2 km', latest: 'Latest review: 5 months ago', win: false },
    ],
    /** Page-number row between the two listings: the weaker one is buried pages later. */
    pager: { buriedPage: 'Page 3', next: 'Next' },
    winTag: 'Gets the call',
    question: 'Similar price. Similar distance. Which one would you call?',
    caption: 'Illustrative example with fictional businesses — not a real search result or ranking.',
  },
  reviews: {
    visitDone: 'Visit complete',
    request: 'Thanks for visiting today! Would you share how it went? It takes a few seconds.',
    requestButton: 'Leave a review',
    formTitle: 'Your review',
    post: 'Post',
  },
  lead: {
    assistant: 'Assistant',
    status: 'Replies instantly',
    time: '23:47',
    messages: [
      { from: 'in', text: 'Hi, do you have availability for a consultation next week?' },
      { from: 'out', text: 'Yes — Tuesday and Thursday afternoons are open. What would you like help with?' },
      { from: 'in', text: 'Teeth whitening. Ideally Thursday.' },
      { from: 'out', text: 'Great. Could I take your name and the best way to reach you, so the team can confirm a time?' },
      { from: 'in', text: 'I’m Marko. Email is easiest.' },
    ],
    leadTitle: 'Qualified enquiry sent to your team',
    leadMeta: 'Service · preferred day · contact details · full conversation',
  },
  reactivation: {
    optOut: 'Opt-out link included',
    replies: [
      { initial: 'A', text: '“Yes please — is Thursday free?”', meta: 'Replied · handed to your team with full history' },
      { initial: 'D', text: '“Good timing, I was about to call.”', meta: 'Replied · sequence stopped automatically' },
    ],
  },
  workflow: {
    nodes: ['Order email', 'Spreadsheet', 'Invoice', 'Calendar'],
    todayTag: 'Today',
    todayLabel: 'Someone copies each step by hand',
    copy: 'copy',
    todayFoot: 'Waits for someone to be free · a chance for mistakes at every step',
    autoTag: 'Automated',
    autoLabel: 'Information flows by itself',
    autoFoot: 'Seconds, every time · your team is alerted only when a decision is needed',
  },
  website: {
    notes: [
      { t: 'What you do, understood in seconds', d: 'A clear offer for a specific customer — no vague slogans.' },
      { t: 'Proof where doubts appear', d: 'Reviews, results and credentials placed next to the claims they support.' },
      { t: 'One obvious next step', d: 'A single, repeated call to action instead of ten competing links.' },
      { t: 'Answers before they ask', d: 'Prices, process and FAQs — or an assistant that answers instantly.' },
      { t: 'Every enquiry captured and answered', d: 'Forms connected to instant replies and follow-up, not an unwatched inbox.' },
    ],
  },
  video: {
    step1: '1 · One idea',
    idea: '“Show how a weekend booking works, start to finish.”',
    ideaText: 'Script, hook and visuals planned around one clear message.',
    step2: '2 · Every format',
    formats: [
      { ratio: '9:16', label: 'Reels, Shorts, Stories' },
      { ratio: '1:1', label: 'Feed posts' },
      { ratio: '16:9', label: 'YouTube, website' },
    ],
    step3: '3 · On a schedule',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    scheduleText: 'Approved by you, then published consistently — not whenever someone has time.',
  },
  apps: {
    before: 'Before',
    files: ['prices_FINAL_v3_new.xlsx', 'orders 2026 (copy).xlsx', 'schedule – Ana’s version.xlsx', 'clients_OLD_dont_use.xlsx'],
    question: '“Which file is the current one?”',
    menu: ['Jobs', 'Schedule', 'Clients', 'Quotes'],
    title: 'Jobs',
    newItem: '+ New job',
    rows: [
      { t: 'Kitchen renovation', s: 'Confirmed', c: 'ok' },
      { t: 'Office cleaning — weekly', s: 'Scheduled', c: 'info' },
      { t: 'Bathroom tiling', s: 'Quote sent', c: 'wait' },
      { t: 'Window replacement', s: 'In progress', c: 'info' },
    ],
    sync: 'In sync with accounting and calendar',
  },
};
