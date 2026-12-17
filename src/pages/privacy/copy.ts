/** Words of /privacy/. The master is the Google Doc; the facts must match what the site does. */
export interface Block {
  title?: string
  text: string
}

export const opening = {
  headline: 'What this site knows about you',
  intro: [
    'Not much, and I want to keep it that way. This is my personal site. I look at how people use it so I can make it better. I don’t run ads here, and I don’t sell your data.',
    'I’m Guilherme Rodrigues, based in Riyadh, and I’m the person responsible for what this site collects. If anything here is unclear, write to contact@gui-ux.com.',
  ],
}

export const sections: { title: string; blocks: Block[] }[] = [
  {
    title: 'Before you answer the cookie banner',
    blocks: [
      {
        text: 'I count visits without storing anything on your device for it. I can see which page was opened, how far someone scrolled, what was clicked, the type of browser and device, the site they came from, and a rough location based on the internet connection, usually a city. I can’t tell whether you have been here before.',
      },
    ],
  },
  {
    title: 'If you accept',
    blocks: [
      { text: 'Two tools then set cookies, so I can tell a returning visitor from a new one.' },
      {
        title: 'PostHog',
        text: 'PostHog shows me how pages are used. With your consent it can also record a visit: mouse movements, clicks and scrolling, played back like a video. It records only some visits, and recordings are deleted after 30 days. The data is stored in the European Union, and PostHog is set not to keep your IP address. Its cookie lasts one year.',
      },
      {
        title: 'Google Analytics',
        text: 'Google Analytics gives me totals, such as how many people visited and from which countries. Its cookies last up to 400 days, and Google may process the data outside your country. It starts only after you accept. The script that starts it, Google Tag Manager, loads on every page, so Google sees your IP address at that moment.',
      },
    ],
  },
  {
    title: 'If you say no',
    blocks: [
      {
        text: 'The site works exactly the same. One cookie remembers your answer for a year so I don’t have to ask on every page. That banner is run by a service called Cookiebot.',
      },
    ],
  },
  {
    title: 'What happens either way',
    blocks: [
      {
        text: 'GoDaddy hosts this site. Like any host, it sees your IP address when it sends you a page. It also sets three cookies of its own to measure visits and performance. The longest lasts one year.',
      },
    ],
  },
  {
    title: 'If you write to me',
    blocks: [
      {
        text: 'I get your email address and whatever you choose to tell me. I use it to reply. I keep it for as long as the conversation needs it, and I don’t add you to a mailing list.',
      },
    ],
  },
  {
    title: 'Your choices',
    blocks: [
      {
        text: 'You can change your mind about cookies at any time with the cookie button in the bottom corner of the page. You can also ask me what I hold about you, or ask me to correct or delete it. Write to contact@gui-ux.com. If you never accepted cookies and never wrote to me, I probably can’t tell which visit was yours.',
      },
    ],
  },
  {
    title: 'The blog',
    blocks: [
      {
        text: 'My blog runs separately on WordPress and has its own privacy page: blog.gui-ux.com/privacy-policy',
      },
    ],
  },
]

export const updated = 'Last updated December 17, 2026. If I change what the site collects, I’ll change this page too.'

export const site = [
  { label: 'Homepage', href: '/' },
  { label: 'Digital transformation', href: '/digital-transformation/' },
  { label: 'AI transformation', href: '/ai-transformation/' },
  { label: 'Blog', href: 'https://blog.gui-ux.com/' },
]
