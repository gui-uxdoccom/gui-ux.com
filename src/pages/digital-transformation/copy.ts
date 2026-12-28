/**
 * /digital-transformation/ — all words for the page.
 *
 * Status: APPROVED by Guilherme on 2026-12-06 (round 3 Google Doc).
 * The Google Doc is the master for words; this file is what the site builds
 * from. Change words in the doc first, then sync here.
 *
 * Every figure comes from the CV, the site data or Guilherme directly.
 * Spelling: American (program, center, recognize), as Guilherme edits.
 */

export const meta = {
  title: 'Digital Transformation Leader, Gulf & Brazil — Guil Rodrigues',
  description:
    'Digital change at a sovereign wealth fund, the UAE’s largest bank and its largest telecom: what changed, in numbers, and how the work was done.',
  canonical: 'https://gui-ux.com/digital-transformation/',
}

export const opening = {
  kicker: 'Guil Rodrigues',
  headline: 'Digital transformation, with or without AI.',
  lede: 'I have worked in digital for more than twenty years, and in the Gulf since 2012, leading change inside large institutions: a sovereign wealth fund, the UAE’s largest bank and its largest telecom. Each time I started from design thinking: the people who use the service come first, and the technology, AI included, comes second. This page sets out what changed in each, and how I work.',
  place: 'Riyadh, Saudi Arabia',
  role: 'Senior Vice President, Digital Experiences & Platforms, Public Investment Fund (PIF)',
}

// Layout B (results first): each chapter opens with its own figures.
// These are the "Four figures" of the Google Doc: figure 4 leads PIF,
// figures 2 and 3 lead payit, figure 1 leads Etisalat.
export type Figure = { value: string; label: string; from?: number; to?: number; scale?: [number, number] }


export const chapters = [
  {
    period: '2022 – today',
    organisation: 'Public Investment Fund',
    place: 'Riyadh',
    figures: [{ value: '2', label: 'AI tools I built myself at the Public Investment Fund' }] as Figure[],
    title: 'A sovereign fund’s digital presence, run as a product',
    situation:
      'The Fund speaks to investors, partners, media and the public through its digital platforms, and it sits above a large and growing portfolio of companies that carry its name.',
    work: 'I lead the team that selects, builds and runs those platforms: the corporate website, the customer data platform behind its marketing, and the checks that keep portfolio companies consistent with the Fund’s brand online. Those checks cover the websites of about 60 portfolio companies, and link checks run across more than 100. Where a task was slow and manual, we built a tool instead of buying one, and I wrote two of them myself. One, a chat assistant that answers website and search questions in plain language, is used by 80% of the Digital Experience team and by colleagues outside it. None of them had to learn an analytics tool to get an answer.',
    result:
      'A summary of website performance reaches leadership and the digital team every week, without anyone opening an analytics tool. On the 1st of every month the Chief Marketing Officer receives a report of the figures that matter, in charts, inside the chat tool the Fund already uses. Two AI tools run in daily use, built in-house.',
  },
  {
    period: '2018 – 2022',
    organisation: 'First Abu Dhabi Bank',
    place: 'Abu Dhabi',
    figures: [
      { value: '3.5 → 4.5', label: 'payit app rating at First Abu Dhabi Bank, the UAE’s largest bank, in 30 days', from: 3.5, to: 4.5, scale: [1, 5] },
      { value: '1,000 → 350,000', label: 'payit downloads, from the day I joined to the day I left', from: 1000, to: 350000, scale: [0, 350000] },
    ] as Figure[],
    title: 'payit: a start-up inside the UAE’s largest bank',
    situation:
      'payit was the UAE’s first fully featured digital wallet. It ran as a lean business inside the country’s largest bank, so it had to move at a start-up’s pace while passing through a bank’s processes and controls. Customers were rating the app 3.5.',
    work: 'I began in marketing. At GITEX Shopper 2018 we invited visitors to join payit with a 50 dirham discount on purchases paid by sound, a payment method newly installed at partner stores such as Sharaf DG. In the three days of the event we signed up more than 30% of the user base payit had at the time. I then led customer experience and design. We mapped the journeys for consumers and businesses and set up a Voice of the Customer program with Net Promoter Score. I pushed for the habit of listening: to support calls, to social media, to app reviews. We brought in Medallia to collect feedback and close the loop with each customer, and connected it to Zendesk, which I deployed myself, writing the reply scripts and at times answering customers. We launched remittance through Mastercard and MoneyGram, which the bank did not yet offer, and a marketplace. We also rewrote the messages customers saw when a transfer failed, so they knew what had happened without contacting support.',
    result:
      'The app rating rose from 3.5 to 4.5 within 30 days. Downloads grew from about 1,000 when I joined to 350,000 when I left. The bank later built remittance into its personal banking app on the foundation payit had laid. Clearer messages on failed transfers reduced support emails and calls.',
  },
  {
    period: '2016 – 2018',
    organisation: 'Etisalat',
    place: 'Dubai',
    figures: [{ value: '1.2M', label: 'people using Smiles, the loyalty app of the UAE’s largest telecom, redesigned by the Etisalat Design Studio' }] as Figure[],
    title: 'One studio behind a telecom’s transformation',
    situation:
      'The UAE’s largest telecom was rebuilding how customers dealt with it, from the website to the shop floor.',
    work: 'I ran the operations of the Etisalat Design Studio: 42 service, interaction and visual designers, content strategists and creative technologists, most of them from an agency working in-house. The head of the studio set the design direction and I contributed to it; keeping the studio and the agency delivering was mine. We delivered the transformation program across etisalat.ae and its online store, the My Etisalat app and the payment machines, and redesigned the Smiles loyalty app. For the business-to-business team we researched and designed bespoke applications. Before building the payment machine, we tested a prototype with customers.',
    result:
      'Smiles reached about 1.2 million users, rated 4.6 on the App Store and 4.3 on Google Play. The findings from the payment machine tests lowered the cost of building it.',
  },
]

export const method = {
  title: 'How I lead the work',
  intro: 'Four habits, each learned on a project where the alternative had already failed.',
  points: [
    {
      title: 'Listen to your customer',
      text: 'Reviews, complaints and scores come before the roadmap. I do not pick a technology and then look for a problem it can solve. At payit, the fastest gain came from answering customers, not from a new feature.',
    },
    {
      title: 'Fail fast: ideate, create, test, iterate, repeat',
      text: 'A rough model people can touch settles arguments a document cannot. For the Dubai Smart Gate, we tested the machine with people in styrofoam before manufacturing or developing anything.',
      link: { href: 'https://blog.gui-ux.com/design-ux/prototyping-the-dubai-smart-gate-in-styrofoam/', text: 'Read the styrofoam story' },
    },
    {
      title: 'Build small before you buy big: the agile way',
      text: 'Short cycles, small releases, and a decision after each one. A working tool in weeks shows what a platform must do, and sometimes removes the need for one. The analytics assistant I built at the Fund costs a few dollars a month to run.',
    },
    {
      title: 'Speak people’s language: report in numbers the customer would recognize',
      text: 'App ratings, people served, time to an answer. If the measure only makes sense inside the building, it is the wrong measure.',
    },
  ],
}

export const foundations = {
  title: 'Before that',
  text: 'I started in Brazil in 2004 as a web trainee, designing sites in Fireworks and coding them in Dreamweaver. I went on to design interfaces at TOTVS, one of Brazil’s largest software companies, and software at HP. I moved into design because the look and feel was what stood out to me. I would spend time aligning buttons and making sure the interface was readable. At emaratech in Dubai I led the team whose concept became the Smart Gate that passengers use at Dubai Airports today. At EOV Media I worked with the Ministry of Finance, Dubai SME and the Abu Dhabi Pension Fund.',
}

export const education = {
  title: 'Education',
  items: [
    { year: '2026', name: 'General Management Program', school: 'University of Cambridge Judge Business School' },
    { year: '2025', name: 'Executive Development Program', school: 'Wharton' },
    { year: '2024', name: 'Leading AI and Digital Transformation', school: 'INSEAD' },
    { year: '2023', name: 'Cultivating Creative Collaboration', school: 'IDEO U' },
    { year: '2022', name: 'Disruptive Strategy', school: 'Harvard Business School Online' },
    { year: '2020', name: 'Postgraduate, Innovation and Design Thinking', school: 'Emeritus' },
    { year: '2009', name: 'Bachelor, Information Systems', school: 'Faculdade Dom Bosco' },
  ],
}

export const about = {
  title: 'In brief',
  text: 'Brazilian, in the Gulf since 2012: ten years in Dubai and Abu Dhabi, and in Riyadh since 2022. I work in English and Portuguese, and I am learning Spanish and Italian.',
}

export const contact = {
  title: 'Start a conversation',
  text: 'If you are working through a transformation and want to compare notes or exchange thoughts, write to me. I take on a limited number of advisory engagements: transformation reviews, AI adoption programs and executive workshops. I am based in Riyadh and work with companies across the GCC and remotely.',
  email: 'contact@gui-ux.com',
  linkedin: 'https://www.linkedin.com/in/uxguilherme/',
  button: 'Start a conversation',
}

/** the page’s questions, word for word the FAQPage schema in index.html */
export const faq = {
  title: 'Questions, answered',
  items: [
    {
      q: 'How long does digital transformation take to show results?',
      a: 'Weeks, when the measure is right. At payit, the wallet of the UAE’s largest bank, the app rating moved from 3.5 to 4.5 within 30 days, mostly by listening to customers and fixing what they tripped over, not by shipping new features.',
    },
    {
      q: 'Do you need AI for digital transformation?',
      a: 'No. The payit turnaround used none: journey mapping, a Voice of the Customer program and clearer error messages did the work. AI earns its place when it removes a slow, manual job, like checking 60 portfolio company websites by hand, which a tool now does at the Public Investment Fund.',
    },
    {
      q: 'What is a Voice of the Customer program?',
      a: 'A standing habit of collecting what customers say (app reviews, support calls, social media), scoring it with measures like NPS and CSAT, and closing the loop with each customer. At payit it ran on Medallia connected to Zendesk, and it fed the roadmap instead of a report nobody read.',
    },
    {
      q: 'Is Guil Rodrigues available for advisory work?',
      a: 'Yes, Guil takes on a limited number of advisory engagements: UX, Design, Digital and AI transformation reviews, AI adoption programs and executive workshops. He is based in Riyadh and works with companies across the GCC and remotely.',
    },
  ],
}

/**
 * PENDING APPROVAL — words added with the loud design (2026-12-14). They are
 * not in the Google Doc yet. Each is cut from an approved sentence above;
 * change or strike them there, then sync here.
 */
export const extras = {
  /** the labelled results under the opening */
  results: [
    { chapter: 'pif', from: '', value: '60', label: 'portfolio companies’ websites checked against the Fund’s brand', organisation: 'Public Investment Fund' },
    { chapter: 'payit', from: '3.5', value: '4.5', label: 'payit app rating, in 30 days', organisation: 'First Abu Dhabi Bank' },
    { chapter: 'payit', from: '', value: '350,000', label: 'payit downloads, up from 1,000', organisation: 'First Abu Dhabi Bank' },
    { chapter: 'etisalat', from: '', value: '1.2M', label: 'people using Smiles, the loyalty app', organisation: 'Etisalat' },
  ],
  /** the figure that opens the PIF chapter, and its label, line by line */
  scope: {
    value: '60',
    lines: ['portfolio companies', 'kept consistent with', 'the Fund’s brand online'],
    spoken: 'About 60 portfolio companies’ websites kept consistent with the Fund’s brand online. Two AI tools built in-house.',
  },
  stickers: { pif: '2 AI tools built in‑house', payit: 'from 3.5', etisalat: 'rated 4.6' },
  barNote: 'The bar is drawn to scale.',
  /** links to the rest of the site, at the foot of the page */
  site: [
    { label: 'Homepage', href: '/' },
    { label: 'AI transformation', href: '/ai-transformation/' },
    { label: 'Advisory', href: '/advisory/' },
    { label: 'Blog', href: 'https://blog.gui-ux.com/' },
    { label: 'Privacy', href: '/privacy/' },
    { label: 'llms.txt', href: '/llms.txt' },
  ],
  skip: 'Skip to content',
  /** short names for the chapter index */
  index: { top: 'Opening', pif: 'PIF', payit: 'payit', etisalat: 'Etisalat', method: 'How I lead', background: 'Background', faq: 'Questions', contact: 'Contact' },
}
