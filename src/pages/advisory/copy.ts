/**
 * /advisory/ — all words for the page.
 *
 * Search title and description live here and must match the <head> of
 * advisory/index.html. The FAQ answers must match the FAQPage schema there.
 */

export const meta = {
  title: 'Digital & AI Transformation Advisory — Guil Rodrigues',
  description:
    'Digital & AI transformation advisory by Guil Rodrigues: transformation reviews, AI adoption programs and executive workshops, across the GCC and remotely.',
}

export const opening = {
  kicker: 'Advisory',
  headline: 'Senior digital and AI help, scoped to the problem.',
  lede: 'Alongside my role as Senior VP of Digital Experiences & Platforms at the Public Investment Fund, I take on a limited number of advisory engagements. This page is what I offer, who it helps, and how it works.',
}

/** proof points under the opening: real figures from the work, with sources on the other pages */
export const results = [
  { value: '4.5', label: 'payit app rating at the UAE’s largest bank, up from 3.5 in 30 days' },
  { value: '350,000', label: 'payit downloads, up from 1,000' },
  { value: '1.2M', label: 'people using Smiles, the loyalty app of the UAE’s largest telecom' },
  { value: '80%', label: 'of a digital team using the AI tool I built, at $3–5 a month to run' },
]

export const offers = {
  title: 'What I offer',
  items: [
    {
      name: 'Transformation review',
      text: 'An outside senior look at your digital transformation. I go through your platforms, your customer journeys and your numbers, talk to your team, and hand leadership a written review: what is working, what is stuck, and what to do next, in the order to do it.',
    },
    {
      name: 'AI adoption program',
      text: 'Most companies have AI tools and no adoption. I pick one painful workflow with your team, build or shape a small tool around it, put it where people already work, and iterate until it sticks. Then we do the next one. At the Fund, that approach got 80% of a team using a tool that costs a few dollars a month to run.',
    },
    {
      name: 'Executive workshops',
      text: 'Half-day and full-day sessions for leadership teams: design thinking, customer experience, AI adoption. Practical, built on real cases from a sovereign wealth fund, the UAE’s largest bank and its largest telecom.',
    },
    {
      name: 'Ongoing advisory',
      text: 'A standing senior voice on digital and AI: regular sessions with your leadership, and on call for the decisions in between. For companies that want continuity without adding a permanent executive seat.',
    },
  ],
}

export const whoFor = {
  title: 'Who it helps',
  items: [
    {
      name: 'Companies mid-transformation',
      text: 'You are months or years into a digital transformation and want a senior outside view on whether it is working, from someone who has done it inside organizations like yours.',
    },
    {
      name: 'Teams that bought AI and cannot get adoption',
      text: 'The licenses are paid, the pilot impressed everyone, and daily use is near zero. That is a design problem, and it is the one I solve best.',
    },
    {
      name: 'HR and leadership building senior capability',
      text: 'You need senior digital and AI guidance for a defined problem, without a full-time executive hire. An advisory engagement gives you exactly that.',
    },
  ],
}

export const howIWork = {
  title: 'How I work',
  points: [
    {
      title: 'Advisor, not a fractional seat',
      text: 'Every engagement has a defined scope and a deliverable, agreed before we start. I do not hold an ongoing executive role in your company.',
    },
    {
      title: 'Hands-on',
      text: 'Twenty years in digital, and I still build things myself. You get the person who does the work, not a junior team behind a senior name.',
    },
    {
      title: 'Based in Riyadh, working across the GCC and remotely',
      text: 'On site for workshops and the sessions that matter.',
    },
    {
      title: 'English and Portuguese',
      text: 'Twenty years of working with international teams, in the Gulf since 2012.',
    },
  ],
}

export const faq = {
  title: 'Questions, answered',
  items: [
    {
      q: 'What does an advisory engagement look like?',
      a: 'A defined scope and a deliverable, agreed before we start: a written review, an adoption program built around one workflow, a workshop series, or a standing advisory arrangement. You always know what you get and when.',
    },
    {
      q: 'Do you work remotely?',
      a: 'Yes. I am based in Riyadh and work with companies across the GCC and remotely. I come on site for workshops and the sessions that matter.',
    },
    {
      q: 'What is the difference between a fractional executive and an advisor?',
      a: 'A fractional executive holds an ongoing, part-time leadership seat inside your company. An advisor is brought in for defined work: a review, a program, a series of workshops. Guil works in the advisory model, which suits companies that want senior guidance on a specific problem without adding a permanent role.',
    },
    {
      q: 'How much does an advisory engagement cost?',
      a: 'It depends on scope. Every engagement starts with a conversation about your problem; pricing follows the scope, not a rate card.',
    },
    {
      q: 'Is Guil Rodrigues available for advisory work?',
      a: 'Yes. Alongside his role as Senior VP of Digital Experiences & Platforms at the Public Investment Fund, Guil takes on a limited number of advisory engagements: digital and AI transformation reviews, AI adoption programs and executive workshops. He is based in Riyadh and works with companies across the GCC and remotely.',
    },
  ],
}

export const contact = {
  title: 'Start a conversation',
  text: 'Tell me the problem you are working on. If it is not something I can help with, I will say so and point you somewhere useful.',
  email: 'contact@gui-ux.com',
  linkedin: 'https://www.linkedin.com/in/uxguilherme/',
  button: 'Start a conversation',
}

/** interface words */
export const ui = {
  name: 'Guil Rodrigues',
  skip: 'Skip to content',
  index: [
    { id: 'offer', label: 'What I offer' },
    { id: 'who', label: 'Who it helps' },
    { id: 'how', label: 'How I work' },
    { id: 'faq', label: 'Questions' },
    { id: 'contact', label: 'Contact' },
  ],
  site: [
    { label: 'Homepage', href: '/' },
    { label: 'Digital transformation', href: '/digital-transformation/' },
    { label: 'AI transformation', href: '/ai-transformation/' },
    { label: 'Blog', href: 'https://blog.gui-ux.com/' },
    { label: 'Privacy', href: '/privacy/' },
    { label: 'llms.txt', href: '/llms.txt' },
  ],
}
