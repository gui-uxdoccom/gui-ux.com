import { trackContact } from '@/lib/analytics'
import { contact, faq, howIWork, offers, opening, results, ui, whoFor } from './copy'

/**
 * /advisory/: the services page. Deliberately plain: no scroll engine, no canvas,
 * everything readable with or without JavaScript.
 */
const SLUG = 'advisory'

export default function Page() {
  const mail = `mailto:${contact.email}`
  const wrote = () => trackContact(SLUG, 'email')

  return (
    <div className="adv">
      <header className="bar">
        <a className="skip" href="#main">
          {ui.skip}
        </a>
        <a className="me" href="/">
          {ui.name}
        </a>
        <nav className="index" aria-label="Sections">
          {ui.index.map((s) => (
            <a href={`#${s.id}`} key={s.id}>
              {s.label}
            </a>
          ))}
        </nav>
        <a className="cta" href={mail} onClick={wrote}>
          {contact.button}
        </a>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" id="top" aria-labelledby="headline">
          <p className="kicker">{opening.kicker}</p>
          <h1 id="headline">{opening.headline}</h1>
          <p className="lede">{opening.lede}</p>
        </section>

        <section className="strip" aria-label="Results at a glance">
          <ul>
            {results.map((r) => (
              <li key={r.value}>
                <strong>{r.value}</strong>
                <span>{r.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="offer" id="offer" aria-labelledby="offer-title">
          <h2 id="offer-title">{offers.title}</h2>
          <ol>
            {offers.items.map((item, i) => (
              <li key={item.name}>
                <span className="num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="who" id="who" aria-labelledby="who-title">
          <h2 id="who-title">{whoFor.title}</h2>
          <ul>
            {whoFor.items.map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="how" id="how" aria-labelledby="how-title">
          <h2 id="how-title">{howIWork.title}</h2>
          <ul>
            {howIWork.points.map((point) => (
              <li key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="faq" id="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">{faq.title}</h2>
          <ul>
            {faq.items.map((item) => (
              <li key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="close" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">{contact.title}</h2>
          <p className="lede">{contact.text}</p>
          <p className="links">
            <a className="button" href={mail} onClick={wrote}>
              {contact.email}
            </a>
            <a href={contact.linkedin} rel="noopener">
              LinkedIn
            </a>
          </p>
        </section>
      </main>

      <footer className="foot">
        <nav aria-label="The rest of the site">
          {ui.site.map((page) => (
            <a href={page.href} key={page.href}>
              {page.label}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  )
}
