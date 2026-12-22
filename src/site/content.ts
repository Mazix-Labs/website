export const CAL = 'https://cal.com/aksel-bouhachmoud-viznln/30min';
export const EMAIL = 'contact@mazix.io';

export const NAV = [
  { label: 'What we replace', href: '#replace' },
  { label: 'How it works', href: '#how' },
  { label: 'Client work', href: '#work' },
  { label: 'About', href: '#about' },
];

export type Tone = 'ok' | 'wait' | 'plain';
export type Row = {
  label: string;
  paper: string;
  struck?: string;
  app: string;
  note: string;
  tone: Tone;
};
export type Sheet = {
  id: string;
  tab: string;
  form: string;
  number: string;
  app: string;
  rows: Row[];
  sticky: string;
  result: string;
};

/* Invented examples. The same five facts, once on paper and once in software. */
export const SHEETS: Sheet[] = [
  {
    id: 'hire',
    tab: 'Equipment hire',
    form: 'Hire docket',
    number: 'No. 04417',
    app: 'Hire 4417',
    rows: [
      {
        label: 'Customer',
        paper: 'Hadley Builders',
        app: 'Hadley Builders',
        note: 'Account approved',
        tone: 'ok',
      },
      {
        label: 'Machine',
        paper: 'mini digger, the 1.5t',
        app: 'Mini digger 1.5 t',
        note: 'Serviced 3 days ago',
        tone: 'ok',
      },
      { label: 'Out', paper: 'Mon am', app: 'Mon 12, 07:40', note: 'Photos taken', tone: 'plain' },
      {
        label: 'Due back',
        paper: 'Fri',
        struck: 'Thurs',
        app: 'Fri 16, 17:00',
        note: 'Customer reminded',
        tone: 'wait',
      },
      {
        label: 'Signed',
        paper: 'J. Hadley',
        app: 'J. Hadley',
        note: 'Signed on phone',
        tone: 'ok',
      },
    ],
    sticky: 'did we ever invoice this??',
    result: 'Invoice is ready to send',
  },
  {
    id: 'trades',
    tab: 'Building and trades',
    form: 'Job sheet',
    number: 'No. 0283',
    app: 'Job 283',
    rows: [
      {
        label: 'Site',
        paper: '14 Mill Lane, back door',
        app: '14 Mill Lane',
        note: 'Map and access notes',
        tone: 'plain',
      },
      {
        label: 'Work',
        paper: 'replace boiler valve',
        app: 'Replace boiler valve',
        note: 'Done',
        tone: 'ok',
      },
      {
        label: 'Hours',
        paper: '3 ½',
        struck: '3',
        app: '3 h 30',
        note: 'Timed on site',
        tone: 'plain',
      },
      {
        label: 'Parts',
        paper: 'valve + 2 joints',
        app: 'Valve, 2 joints',
        note: 'Taken off stock',
        tone: 'ok',
      },
      {
        label: 'Signed',
        paper: 'Mrs Okoro',
        app: 'Mrs Okoro',
        note: 'Signed on phone',
        tone: 'ok',
      },
    ],
    sticky: 'can’t read the hours, call Tom',
    result: 'Report sent to the customer',
  },
  {
    id: 'property',
    tab: 'Property management',
    form: 'Repair request',
    number: 'Unit 3B',
    app: 'Repair, unit 3B',
    rows: [
      { label: 'Tenant', paper: 'Lina Ortega', app: 'Lina Ortega', note: 'Unit 3B', tone: 'plain' },
      {
        label: 'Problem',
        paper: 'leak under sink',
        app: 'Leak under sink',
        note: '2 photos',
        tone: 'plain',
      },
      { label: 'Urgent?', paper: 'YES', app: 'Urgent', note: 'Moved to the top', tone: 'wait' },
      { label: 'Plumber', paper: 'Dave? or Sam', app: 'Sam', note: 'Accepted 09:12', tone: 'ok' },
      { label: 'Visit', paper: 'Weds??', app: 'Wed 14, 10:00', note: 'Tenant told', tone: 'ok' },
    ],
    sticky: 'she rang again, 3rd time',
    result: 'Tenant can follow it herself',
  },
  {
    id: 'wholesale',
    tab: 'Wholesale',
    form: 'Order form',
    number: 'Fax, p. 1/2',
    app: 'Order 9120',
    rows: [
      {
        label: 'Shop',
        paper: 'Corner Pantry',
        app: 'Corner Pantry',
        note: 'Usual prices applied',
        tone: 'ok',
      },
      {
        label: 'Item',
        paper: 'olive oil 5L',
        app: 'Olive oil 5 L',
        note: '42 in stock',
        tone: 'ok',
      },
      {
        label: 'Quantity',
        paper: '12',
        struck: '21',
        app: '12',
        note: 'Confirmed by the shop',
        tone: 'plain',
      },
      {
        label: 'Delivery',
        paper: 'Thurs if poss',
        app: 'Thu 15',
        note: 'On the van list',
        tone: 'ok',
      },
      {
        label: 'Total',
        paper: 'see price list',
        app: '€486.00',
        note: 'Worked out for you',
        tone: 'plain',
      },
    ],
    sticky: '12 or 21?? ring them',
    result: 'Passed to accounting, no retyping',
  },
];

export const REPLACE = [
  [
    'Job sheets and dockets filled in by hand',
    'A short form on the phone. Photos and signature included.',
  ],
  ['The spreadsheet only one person understands', 'One shared system that shows who changed what.'],
  ['Customers calling to ask where things are', 'A page where they can see it themselves.'],
  [
    'Typing the same order into three places',
    'Typed once. It reaches stock, delivery and accounting.',
  ],
  [
    'Hunting through old files for an answer',
    'An assistant that finds it and shows you the document.',
  ],
];

export const BUILD_LIST = [
  [
    'Software and apps',
    'Web and mobile tools for your team and your customers, designed around how the work already happens.',
  ],
  [
    'Automation',
    'The copying, chasing and reminding between your tools, done for you. A person approves what matters.',
  ],
  [
    'AI assistants',
    'Help with reading documents, drafting replies and finding answers, tested on your own cases before anyone relies on it.',
  ],
  [
    'Data and security',
    'Your records in one place, backed up, with clear rules on who sees what and GDPR handled from day one.',
  ],
  [
    'AI strategy',
    'An honest view of where AI would pay for itself in your business, and where it wouldn’t.',
  ],
];

export const STATS = [
  ['12+', 'intelligent systems shipped'],
  ['5', 'industries served'],
  ['98%', 'move from pilot to production'],
  ['12 weeks', 'median time to first impact'],
];

const B = import.meta.env.BASE_URL;
export const TEAM = [
  ['Aksel', 'Founder and principal architect'],
  ['Oilid', 'AI solutions'],
  ['Mira', 'Product manager'],
  ['Hicham', 'Sales growth'],
  ['Farouk', 'Full-stack engineer'],
].map(([name, role]) => ({ name, role, img: `${B}images/team/${name}.webp` }));

export const LOGOS = [
  ['Natixis IM', 'natixis', 38],
  ['AWS', 'aws', 42],
  ['ENGIE', 'engie', 38],
  ['Uber', 'uber', 26],
].map(([name, file, h]) => ({
  name: String(name),
  h: Number(h),
  img: `${B}images/partners/${file}-clean.png`,
}));

export const FAQ = [
  [
    'We’re not technical. Is that a problem?',
    'No. You explain how the work gets done today, in your own words. We handle the technical side and show you working screens, not diagrams.',
  ],
  [
    'Do we have to change everything at once?',
    'No. We start with the one form or spreadsheet that costs you the most time. The rest stays as it is until that works.',
  ],
  [
    'What if our team won’t use it?',
    'That is the main risk, so we design with the people who fill in the form today. If it’s slower than paper, it isn’t finished.',
  ],
  [
    'Who owns it?',
    'You do: the code, the data and the documentation. You can run it without us, or move it to another team.',
  ],
  [
    'What if software isn’t the answer?',
    'We’ll tell you. Sometimes a better form or a tool you can already buy is enough.',
  ],
];
