/**
 * "Real work", company track record and "why now" copy (homepage, About, service pages).
 * The figures themselves live in src/config/site.ts → credibility.
 */
export const trackRecord = {
  /** Real screenshots, grouped by the kind of work. */
  work: {
    eyebrow: 'Real work',
    title: 'Not concepts. Systems we’ve built.',
    lead: 'A few examples from actual projects. Each one started with a problem that was costing someone time.',
    seeService: 'How this service works',
    seeCase: 'Read the full story',
    app: {
      tag: 'Custom application',
      title: 'One dashboard instead of a hundred messages',
      text: 'Tasks at a Skopje real estate agency were getting lost in chats. Now the owner assigns work in one place and sees what’s done.',
    },
    video: {
      tag: 'AI video production',
      title: 'Creative video, without the editing hours',
      text: 'Made for a car dealership in Skopje that now saves at least 20 hours every month.',
    },
    workflow: {
      tag: 'Workflow automation',
      title: 'New leads, prepared before anyone opens a spreadsheet',
      text: 'One of our own workflows. It takes in leads, looks up information, logs it and has AI draft a personal opening line.',
    },
  },

  workflowShot: {
    label: 'n8n workflow',
    alt: 'Screenshot of an n8n workflow built by CnT AI: leads arrive from an app, are looked up, logged in a spreadsheet, passed to an AI model and sent on by message',
    caption: 'A workflow we built in n8n, connecting an app, a spreadsheet, an AI model and messaging.',
  },

  /** Real-work block on service pages. */
  service: {
    eyebrow: 'From a real project',
    caseLink: 'Read the case study',
    items: {
      'custom-apps': {
        title: 'Built around how one agency actually works',
        text: 'A real estate agency in Skopje was running its team through scattered messages. We didn’t hand them generic software. We built an application around the problems they had.',
        points: [
          'The owner assigns tasks and follows them in one place',
          'Every employee has their own login and sees their own work',
          'Call-centre staff record what each client needs in one standard form',
        ],
      },
      'ai-chatbots': {
        title: 'Answering a real agency’s clients, day and night',
        text: 'We built this chatbot for a real estate agency in Skopje that was missing enquiries. It answers the questions clients ask most and captures their details for the team.',
        points: [
          'Answers questions at any hour',
          'Collects contact details from interested visitors',
          'Leaves the team free for viewings and clients',
        ],
      },
      'ai-video': {
        title: 'A still from a video we produced',
        text: 'An animated character, placed in front of a real car at a Skopje dealership. The dealership used to make and edit its own videos. We took that work over.',
        points: [
          'At least 20 hours saved every month',
          'Ideas that are hard to film with a phone and a free afternoon',
          'Concept, production and editing handled by us',
        ],
      },
      'workflow-automation': {
        title: 'What “it runs by itself” looks like',
        text: 'Most of this work is invisible to your team, and that’s the point. We connect the services you use so information moves between them without anyone copying it by hand.',
        points: [
          'New leads come in and are looked up automatically',
          'Everything is logged in a shared spreadsheet',
          'AI drafts a personal first line, ready to send',
        ],
      },
    } as Record<string, { title: string; text: string; points: string[] }>,
  },

  /** Company figures. Never describe turnover as profit or as clients’ revenue. */
  credibility: {
    eyebrow: 'Our track record',
    title: 'We’ve done this before. It worked.',
    text: 'CnT AI is a working business with real clients. These figures come from our own work with them.',
    doubled: {
      label: 'of our review-automation clients have doubled their five-star Google reviews',
      explain: 'They now have at least twice the five-star reviews they had before we started.',
    },
    improved: {
      label: 'of the businesses we’ve worked with saw an improvement from what we built',
      explain: 'For some, that meant more reviews. For others, faster replies or fewer hours of manual work.',
    },
    turnover: 'CnT AI’s annual turnover last year',
    companies: 'companies we’ve worked with',
    note: 'These are past results, not a guarantee. What improves, and by how much, depends on the business.',
  },

  whyNow: {
    eyebrow: 'Why now',
    title: 'You might not think your business needs AI today.',
    titleAccent: 'Your competitors aren’t waiting for you to find out.',
    lead: 'AI isn’t the future of business anymore. It’s becoming part of how business gets done. Doing everything by hand worked a few years ago. Today it can mean slower replies, missed customers and a team that’s always catching up.',
    shiftsTitle: 'What other businesses are already doing',
    shifts: [
      { title: 'Replying within seconds', text: 'People expect a quick answer. If yours comes tomorrow, they may have booked elsewhere tonight.', service: 'ai-chatbots' },
      { title: 'Handing off repetitive work', text: 'Copying data, sending reminders and chasing updates can run without anyone touching them.', service: 'workflow-automation' },
      { title: 'Selling to customers they already have', text: 'An old customer list is worth money when someone actually contacts it.', service: 'lead-reactivation' },
      { title: 'Building a stronger reputation', text: 'They ask every customer for a review, so they look like the safer choice on Google.', service: 'review-automation' },
      { title: 'Showing up with better marketing', text: 'More creative video, made faster, in front of the same people you want to reach.', service: 'ai-video' },
    ],
    closeTitle: 'You don’t need AI because it’s trending.',
    closeText: 'You need it where it solves a real problem. We find what’s costing you time, money or customers, then build the right fix for it. If something doesn’t need AI, we’ll tell you.',
    cta: 'Find out what you’re missing',
  },
};
