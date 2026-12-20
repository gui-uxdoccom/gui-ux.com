/**
 * All words for /ai-transformation/.
 * Master: Google Doc "ai-transformation — page copy (round 2)", synced 2026-12-16; Caramelo link and closing lines changed 2026-12-20.
 * Search title and description live here and must match the <head> of ai-transformation/index.html.
 */

export const meta = {
  title: 'AI Adoption & Transformation Executive Who Builds — Guil Rodrigues',
  description:
    'Guil Rodrigues runs digital platforms at a sovereign wealth fund and still builds AI tools himself: what he built, and what gets a whole team using AI.',
}

export const hero = {
  headline: ['Most executives', 'buy AI.', 'I build it.'],
  introduction:
    'I run digital platforms at the Public Investment Fund, and I still build things myself. Here are three things I made, two for the Fund and one of my own, and what they taught me about getting a whole team to use AI, not one person with a chat window.',
}

export type Chapter = {
  id: string
  name: string
  where: string
  figure: string
  label: string
  title: string
  body: string[]
  caption: string
  link?: { href: string; text: string }
}

export const chapters: Chapter[] = [
  {
    id: 'caramelo',
    name: 'Caramelo',
    where: 'Inside the Fund',
    figure: '80%',
    label: 'of the Digital Experience team use it',
    title: 'Nobody wants to learn an analytics tool',
    body: [
      'So I put the answers where people already were: the team chat. You ask Caramelo how a page did last week, and it tells you, in a sentence, with the number behind it.',
      'A summary now lands with leadership every week, and on the 1st of each month the Chief Marketing Officer gets the figures that matter, in charts, in the same chat.',
      'It costs about $3 to $5 a month to run. Compare that with training people on an analytics tool and the time they’d spend in it just to see visits between two dates. Caramelo answers in seconds.',
      'I did not run a training program or send a launch email. It’s UX: people will use what they know or are familiar with. You talk to it the way you’d talk to a colleague, so there was nothing new to learn. Getting people to come back took longer.',
      'Underneath, it is a small service I wrote myself: it reads the Fund’s analytics, answers inside Webex — the chat the company already uses — and posts the summaries on a schedule. And the weekly card is deliberately simple: no AI writes it. It shows what was measured, and people decide what it means.',
    ],
    caption: 'The weekly summary as it arrives in chat. Sample data.',
    link: {
      href: 'https://blog.gui-ux.com/ai-stuff/how-to-get-a-team-to-use-ai/',
      text: 'Read how it failed first, and what fixed it',
    },
  },
  {
    id: 'brand-monitor',
    name: 'Portfolio Company Brand Monitor',
    where: 'Inside the Fund',
    figure: '60',
    label: 'portfolio company websites, checked by a tool',
    title: 'The kind of job nobody likes or does twice',
    body: [
      'The Fund sits above a lot of companies that carry its name. Checking 60 websites by hand to see how each one shows, whether it’s up, and whether it carries the co-branded logo in the footer is a job people do once and then quietly drop. And validating what changed and what didn’t is tedious work.',
      'So a tool does it. It reads each site, runs link checks across more than 100, and hands a person a short list of what to fix.',
    ],
    caption: 'The monthly check, with what needs attention. Sample data.',
  },
  {
    id: 'editor-flow',
    name: 'Editor Flow',
    where: 'My own product',
    figure: '1',
    label: 'person built all of it, with AI',
    title: 'One person with a chat window is not a team',
    body: [
      'Anyone can open Claude or ChatGPT and get a decent article. I will say that first, because it is true. The hard part starts when a team is involved: who wrote it, where each number came from, who approved it.',
      'That is what I built Editor Flow for. It finds the story, drafts it in the brand’s voice with a source behind every claim, and sends it to a named approver.',
      'I made all of it with AI: the name, the logo, the copy, the search work, the website and the app. The tools were new. The process was the one I have used for 20 years: understand who it is for, test early, fix what people trip over.',
    ],
    caption: 'A draft with its sources, ready for an approver.',
    link: { href: 'https://editor-flow.com', text: 'See it at editor-flow.com' },
  },
]

export const lessons = {
  title: 'What building these taught me about AI transformation',
  items: [
    {
      title: 'A chat window makes one person faster. It does not change a team.',
      text: 'Most AI use today is still one person, one prompt, one answer that nobody else can see.',
    },
    {
      title: 'The dull parts are the product.',
      text: 'Who approved it, where the number came from, who can see it. That is what an organization actually needs, and it is the part general tools leave to you.',
    },
    {
      title: 'Small and made to fit beats big and generic.',
      text: 'A tool built around how one team works can join things together that a general tool cannot.',
    },
    {
      title: 'The old process still works.',
      text: 'AI changed how fast I can build. It did not change how I decide what to build.',
    },
  ],
}

export const background = {
  education: [
    { year: '2026', course: 'General Management Program', school: 'University of Cambridge Judge Business School' },
    { year: '2025', course: 'Executive Development Program', school: 'Wharton' },
    { year: '2024', course: 'Leading AI and Digital Transformation', school: 'INSEAD' },
  ],
  bio: 'I am Senior Vice President, Digital Experiences & Platforms, at the Public Investment Fund in Riyadh. Before that I led customer experience and design at First Abu Dhabi Bank and ran operations for the design studio at Etisalat. I started out as a developer in Brazil, and I never really stopped.',
}

export const contact = {
  closing:
    'If you are trying to get a team working with AI or adopting it, I am happy to compare notes. Alongside my role at the Fund, I take on a limited number of advisory engagements: AI adoption programs, transformation reviews and executive workshops, based in Riyadh and working with companies across the GCC and remotely.',
  button: 'Start a conversation',
  email: 'contact@gui-ux.com',
  linkedin: 'https://www.linkedin.com/in/uxguilherme/',
}

/** the page’s questions, word for word the FAQPage schema in index.html */
export const faq = {
  title: 'Questions, answered',
  items: [
    {
      q: 'How do you get a whole team to use AI?',
      a: 'Put it where they already are. Guil put the company’s analytics answers inside the team chat as an assistant called Caramelo: no training program, no launch email, nothing new to learn. 80% of the Digital Experience team now uses it.',
    },
    {
      q: 'What does it cost to build an internal AI tool?',
      a: 'Less than most software licenses. Caramelo costs about $3 to $5 a month to run, against the cost of training a team on an analytics tool and the hours they would spend in it just to see visits between two dates.',
    },
    {
      q: 'Can one person build a real product with AI?',
      a: 'Yes. Guil built Editor Flow alone: the name, the logo, the copy, the search work, the website and the app, all made with AI. The tools are new; the process is the one he has used for 20 years: understand who it is for, test early, fix what people trip over.',
    },
    {
      q: 'Is Guil Rodrigues available for advisory work?',
      a: 'Yes. Alongside his role as Senior VP of Digital Experiences & Platforms at the Public Investment Fund, Guil takes on a limited number of advisory engagements: digital and AI transformation reviews, AI adoption programs and executive workshops. He is based in Riyadh and works with companies across the GCC and remotely.',
    },
  ],
}

/** interface words: not in the Google Doc's page copy, listed in its notes */
export const ui = {
  name: 'Guil Rodrigues',
  skip: 'Skip to content',
  index: [
    { id: 'caramelo', label: 'Caramelo' },
    { id: 'brand-monitor', label: 'Brand Monitor' },
    { id: 'editor-flow', label: 'Editor Flow' },
    { id: 'lessons', label: 'Lessons' },
    { id: 'background', label: 'Background' },
    { id: 'faq', label: 'Questions' },
  ],
  education: 'Education',
  about: 'About me',
  pause: 'Pause motion',
  play: 'Play motion',
  site: [
    { label: 'Homepage', href: '/' },
    { label: 'Digital transformation', href: '/digital-transformation/' },
    { label: 'Advisory', href: '/advisory/' },
    { label: 'Blog', href: 'https://blog.gui-ux.com/' },
    { label: 'Privacy', href: '/privacy/' },
    { label: 'llms.txt', href: '/llms.txt' },
  ],
}
