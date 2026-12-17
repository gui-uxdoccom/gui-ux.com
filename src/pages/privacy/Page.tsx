import { Fragment } from 'react'
import { opening, sections, site, updated } from './copy'

const LINKS: Record<string, string> = {
  'contact@gui-ux.com': 'mailto:contact@gui-ux.com',
  'blog.gui-ux.com/privacy-policy': 'https://blog.gui-ux.com/privacy-policy/',
}

/** plain copy in, the two addresses it mentions out as links */
function Text({ children }: { children: string }) {
  return (
    <p>
      {children.split(/(contact@gui-ux\.com|blog\.gui-ux\.com\/privacy-policy)/).map((part, i) =>
        LINKS[part] ? (
          <a href={LINKS[part]} key={i}>
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </p>
  )
}

export default function Page() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="bar">
        <a href="/">Guil Rodrigues</a>
      </header>
      <main id="main" tabIndex={-1}>
        <h1>{opening.headline}</h1>
        <div className="intro">
          {opening.intro.map((text) => (
            <Text key={text}>{text}</Text>
          ))}
        </div>
        {sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            <div>
              {section.blocks.map((block) => (
                <Fragment key={block.text}>
                  {block.title && <h3>{block.title}</h3>}
                  <Text>{block.text}</Text>
                </Fragment>
              ))}
            </div>
          </section>
        ))}
        <p className="updated">{updated}</p>
      </main>
      <footer>
        <nav aria-label="The rest of the site">
          {site.map((page) => (
            <a href={page.href} key={page.href}>
              {page.label}
            </a>
          ))}
        </nav>
      </footer>
    </>
  )
}
