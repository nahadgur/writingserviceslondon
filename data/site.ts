// data/site.ts
export const siteConfig = {
  name: 'Will Writing Services London',
  tagline: 'Wills, Lasting Powers of Attorney and Estate Planning Across London',
  url: 'https://www.willwritingserviceslondon.co.uk',
  description: 'Will Writing Services London introduces families to an independent provider for wills, lasting powers of attorney and estate planning. The provider drafts the documents and charges clients directly.',
};

// Real testimonials only — do not add placeholder copy here.
// Collect genuine client feedback and add it in this format.
export const TESTIMONIALS: {
  id: string;
  name: string;
  location: string;
  service: string;
  rating: number;
  text: string;
}[] = [];

export const testimonials = TESTIMONIALS;

export const TRUST_BADGES = [
  { icon: 'PoundSterling', title: 'Agree fees directly', description: 'Ask the independent provider for a written quote and what it includes before instructing them.' },
  { icon: 'ShieldCheck', title: 'Independent provider', description: 'The provider takes your instructions, drafts the documents and explains how to sign them.' },
  { icon: 'Award', title: 'London enquiries', description: 'Ask the provider what appointments and home visits they can offer.' },
  { icon: 'UserCheck', title: 'Time-sensitive enquiries', description: 'Let us know if there is a deadline. Confirm availability directly with the provider.' },
];

export const trustBadges = TRUST_BADGES;

export const FAQS_HOME = [
  {
    question: 'What happens if I die without a will in London?',
    answer: 'You die intestate, and the Intestacy Rules distribute your estate — not your wishes. Unmarried partners receive nothing regardless of how long you\'ve lived together. Children from previous relationships may be excluded. Your home could pass to the wrong person. A will is the only mechanism that ensures your estate goes where you intend.',
  },
  {
    question: 'How does the process work?',
    answer: 'We introduce you to an independent provider. If you choose to instruct them, the provider takes your instructions, prepares the documents and explains the signing arrangements.',
  },
  {
    question: 'How much does a will cost in London?',
    answer: 'The independent provider sets and charges their fees. Ask for a written quote and whether there are any separate registration or third-party costs.',
  },
  {
    question: 'How quickly can a will be written?',
    answer: 'Ask the independent provider to confirm a timeline for your circumstances. Tell us when you enquire if you have a deadline.',
  },
  {
    question: 'Do you visit people at home or in hospital?',
    answer: 'Yes. We cover every London borough and most appointments happen at the client\'s home, including evenings and weekends. We also attend hospitals, hospices and care homes, which matters because the signing has to be done in person with two witnesses physically present.',
  },
  {
    question: 'Do I need a solicitor or a will writer?',
    answer: 'Both can produce a valid will. Solicitors are regulated by the SRA. Will writing itself is not a regulated activity in England and Wales, so the practical difference is experience and the complexity of your estate rather than the job title. For estates involving overseas property, contentious family situations, or substantial business assets, a solicitor is generally advisable, and we will tell you plainly when your situation calls for one.',
  },
];

export const FAQS_SERVICES = [
  {
    question: 'What will writing and estate planning services do you provide?',
    answer: 'Single wills, mirror wills for couples, lasting powers of attorney (both property and financial affairs, and health and welfare), protective property trusts, discretionary trusts, comprehensive estate planning reviews, and probate support.',
  },
  {
    question: 'Can the whole process be handled remotely?',
    answer: 'Ask the independent provider which parts of their process they can handle remotely and what arrangements apply to signing your documents.',
  },
  {
    question: 'How do I know my documents will be legally valid?',
    answer: 'Ask the independent provider who will draft the document and explain the signing and witnessing requirements before you proceed.',
  },
];

export const FAQS_LOCATION = [
  {
    question: 'Do you cover all areas of London?',
    answer: 'We accept enquiries from London. Confirm which areas and appointment types the independent provider covers.' ,
  },
  {
    question: 'Why use a London will writer rather than an online service?',
    answer: 'London estates carry complications an online form does not ask about: high property values pushing estates over the inheritance tax threshold, leasehold and share-of-freehold arrangements, business interests, and property held in more than one country. A conversation about your actual circumstances catches those before the will is drafted, not afterwards.',
  },
  {
    question: 'Do you offer ongoing estate planning reviews?',
    answer: 'Yes. Estate planning is not a one-time exercise. Wills should be reviewed after marriage, divorce, births, deaths, property purchases, and significant changes in asset values, and we offer review and update arrangements as your situation changes.',
  },
];
