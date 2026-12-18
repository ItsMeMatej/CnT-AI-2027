/**
 * Privacy Policy and Terms of Use — EDITABLE TEMPLATES.
 * They contain no invented registration details: company identifiers are read
 * from `site.legal` in src/config/site.ts and omitted while empty.
 * Have both documents reviewed by a qualified person before relying on them,
 * then set `site.legal.reviewed = true`.
 *
 * Tokens replaced at render time: {name} {email} {phone} {city} {country} {entity}
 */
export interface LegalSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
}

export default {
  draftNotice: 'This page is being finalised. If you have a question about how we handle your information, email us at {email}.',
  updatedLabel: 'Last updated',
  identityLabels: {
    entity: 'Legal entity',
    registration: 'Registration number',
    tax: 'Tax number',
    address: 'Registered address',
  },
  privacy: {
    meta: {
      title: 'Privacy Policy',
      description: 'How CnT AI collects, uses and protects personal information submitted through this website.',
    },
    title: 'Privacy Policy',
    intro: 'This policy explains what personal information {name} collects through this website, why we collect it, and the choices you have.',
    sections: [
      {
        heading: 'Who we are',
        paragraphs: [
          '{entity} (“{name}”, “we”, “us”) is based in {city}, {country}. You can contact us about anything in this policy at {email} or {phone}.',
        ],
      },
      {
        heading: 'What we collect',
        paragraphs: ['We only collect information you choose to give us, for example when you fill in our contact form, email us or call us. This can include:'],
        list: [
          'your name, email address and, if you provide it, your phone number;',
          'your company or business name;',
          'what you would like to improve, and any other details you include in your message.',
        ],
      },
      {
        heading: 'How we use it',
        paragraphs: [
          'We use this information to reply to your enquiry, arrange and hold a consultation, prepare a proposal if you ask for one, and keep a record of our correspondence. We do not sell your information, and we do not use it for unrelated marketing without your consent.',
        ],
      },
      {
        heading: 'Legal basis',
        paragraphs: [
          'We process your information because you asked us to contact you (steps taken at your request before a possible contract) and because we have a legitimate interest in responding to business enquiries. Where we rely on consent, you can withdraw it at any time.',
        ],
      },
      {
        heading: 'Who else processes it',
        paragraphs: [
          'Depending on how you contact us, your information may pass through our email provider and, if configured, the service that delivers our website contact form. These providers process data on our behalf. We will list them here once they are confirmed.',
        ],
      },
      {
        heading: 'How long we keep it',
        paragraphs: [
          'We keep enquiry information only for as long as needed to respond and, if we work together, for the duration of that relationship and any period required by law. You can ask us to delete it sooner.',
        ],
      },
      {
        heading: 'Cookies and analytics',
        paragraphs: [
          'This website does not currently use tracking or advertising cookies, and does not use analytics. If that changes, we will update this policy and, where required, ask for your consent first.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'Under applicable data-protection law, including North Macedonia’s Law on Personal Data Protection, you may have the right to access, correct or delete your personal information, to object to or restrict its processing, and to complain to the data-protection supervisory authority. To exercise these rights, email {email}.',
        ],
      },
      {
        heading: 'Changes to this policy',
        paragraphs: ['We may update this policy from time to time. The date at the top of this page shows when it was last changed.'],
      },
    ] as LegalSection[],
  },
  terms: {
    meta: {
      title: 'Terms of Use',
      description: 'The terms that apply to using the CnT AI website.',
    },
    title: 'Terms of Use',
    intro: 'These terms apply to your use of this website. They do not cover any services we provide to clients — those are governed by a separate written agreement.',
    sections: [
      {
        heading: 'About this website',
        paragraphs: ['This website is operated by {entity}, based in {city}, {country}. Contact: {email}.'],
      },
      {
        heading: 'Information on this website',
        paragraphs: [
          'The content on this website is general information about our services. It is not professional advice for your specific situation, and it is not an offer or a guarantee of any particular result. Examples and illustrations on this site are illustrative unless they are clearly presented as client case studies.',
          'Any project, price, timeline, guarantee or result is only binding when it is set out in a written proposal or agreement that both parties have accepted.',
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [
          'The text, design, graphics and logo on this website belong to {name} or are used with permission. You may view and share pages for personal or internal business use, but you may not copy, republish or use them commercially without our written permission.',
        ],
      },
      {
        heading: 'Links to other websites',
        paragraphs: ['Where we link to other websites, we do so for convenience. We are not responsible for their content or privacy practices.'],
      },
      {
        heading: 'Availability and liability',
        paragraphs: [
          'We aim to keep this website accurate and available, but we cannot guarantee it will always be error-free or uninterrupted. To the extent permitted by law, we are not liable for losses arising from your use of, or reliance on, this website.',
        ],
      },
      {
        heading: 'Changes',
        paragraphs: ['We may update these terms from time to time. The date at the top of this page shows when they were last changed.'],
      },
      {
        heading: 'Contact',
        paragraphs: ['Questions about these terms? Email {email} or call {phone}.'],
      },
    ] as LegalSection[],
  },
};
