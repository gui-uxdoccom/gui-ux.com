import { useLayoutEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { trackContact } from '@/lib/analytics'
import { about, chapters, contact, education, extras, faq, foundations, method, opening } from './copy'
import { chapterPlates, gatePlate, type Plate } from './images'
import { makeOdometer } from './odometer'

gsap.registerPlugin(ScrollTrigger)

/**
 * /digital-transformation/ in the loud design (see DESIGN.md).
 * Without JavaScript, in the prerendered HTML and with reduced motion the page
 * is complete and still: every number shows its final value as plain text and
 * nothing pins. Motion is added on top by the effect below.
 */
const SLUG = 'digital-transformation'
const [pif, payit, etisalat] = chapters
const FROM = 1000
const TO = 350000
const STOPS = Object.entries(extras.index).map(([id, label]) => ({ id, label }))

/** long copy reads better in short paragraphs: three sentences each */
function paragraphs(text: string) {
  const sentences = text.split(/(?<=\.)\s+/)
  const out: string[] = []
  for (let i = 0; i < sentences.length; i += 3) out.push(sentences.slice(i, i + 3).join(' '))
  return out
}

/** a paragraph whose words darken from grey to full colour as it is read */
function Words({ text, className }: { text: string; className?: string }) {
  return (
    <p className={className ? `reveal ${className}` : 'reveal'}>
      {text.split(' ').map((word, i) => (
        <span className="w" key={i}>
          {word}{' '}
        </span>
      ))}
    </p>
  )
}

/** a tilted display heading whose words rise in */
function Title({ id, text }: { id: string; text: string }) {
  return (
    <h2 className="title" id={id} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span className="mask" aria-hidden="true" key={i}>
          <span className="word">{word}</span>{' '}
        </span>
      ))}
    </h2>
  )
}

/** how wide each kind of picture is drawn, so the browser can pick a file (see .shots in styles.css) */
const SIZES: Record<string, string> = {
  s1: '(min-width: 900px) 60vw, 100vw',
  s2: '(min-width: 900px) 40vw, 74vw',
  's2 narrow': '(min-width: 900px) 28vw, 60vw',
  'solo narrow': '(min-width: 900px) 50vw, 100vw',
}

function Shot({ plate, kind, tilt }: { plate: Plate; kind: string; tilt: number }) {
  const look = plate.narrow ? `${kind} narrow` : kind
  return (
    <figure className={`shot ${look}`} data-tilt={tilt}>
      <img src={plate.src} srcSet={plate.small && `${plate.small} 800w, ${plate.src} ${plate.width}w`} sizes={plate.small && SIZES[look]} alt={plate.alt} width={plate.width} height={plate.height} loading="lazy" decoding="async" />
      <figcaption>{plate.caption}</figcaption>
    </figure>
  )
}

/** one employer: its number scene, then the story, under one heading */
function Chapter({ id, theme, chapter, plates, scene }: { id: string; theme: string; chapter: (typeof chapters)[number]; plates: Plate[]; scene: ReactNode }) {
  const one = plates.length === 1
  return (
    <section className="chapter" id={id} data-theme={theme} data-stop={id} aria-labelledby={`${id}-title`}>
      <div className="hold">{scene}</div>
      <div className="story">
        <Title id={`${id}-title`} text={chapter.title} />
        <div className="result">
          <h3 className="chip">What changed</h3>
          <Words className="big" text={chapter.result} />
        </div>
        <div className="cols">
          <div>
            <h3 className="chip">The situation</h3>
            <Words text={chapter.situation} />
          </div>
          <div>
            <h3 className="chip">What I did</h3>
            {paragraphs(chapter.work).map((text) => (
              <Words text={text} key={text} />
            ))}
          </div>
        </div>
        <div className={one ? 'shots one' : 'shots'}>
          {plates.map((plate, i) => (
            <Shot plate={plate} kind={one ? 'solo' : i === 0 ? 's1' : 's2'} tilt={i === 0 ? -4 : 5} key={plate.src} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Where({ chapter }: { chapter: (typeof chapters)[number] }) {
  return (
    <p className="where">
      {chapter.organisation}, {chapter.place}
      <br />
      {chapter.period}
    </p>
  )
}

export default function Page() {
  const root = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)

  useLayoutEffect(() => {
    const el = root.current!
    const q = <T extends HTMLElement = HTMLElement>(sel: string, from: ParentNode = el) => from.querySelector<T>(sel)!
    const qa = <T extends HTMLElement = HTMLElement>(sel: string, from: ParentNode = el) => Array.from(from.querySelectorAll<T>(sel))

    // where are we? colours the header and marks the chapter index
    const sections = qa('main > section')
    const marks = qa('.index a')
    let shown: HTMLElement | null = null
    const onScroll = () => {
      const line = window.innerHeight * 0.4
      let current = sections[0]
      for (const section of sections) if (section.getBoundingClientRect().top <= line) current = section
      if (current === shown) return
      shown = current
      el.dataset.theme = current.dataset.theme
      marks.forEach((m) => {
        if (m.dataset.stop === current.dataset.stop) {
          m.setAttribute('aria-current', 'location')
          // on a phone the index is a sideways strip: keep the current chapter in view
          const strip = m.parentElement!
          if (strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: m.offsetLeft - strip.offsetLeft - 16 })
        }
        else m.removeAttribute('aria-current')
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    // the hero switch: with AI (solid) or without (outline)
    const hero = q('.hero')
    let flips: gsap.core.Timeline | null = null
    const flip = () => hero.classList.toggle('is-without')
    const onHeroClick = () => {
      flips?.kill()
      flip()
    }
    hero.addEventListener('click', onHeroClick)

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still) {
      el.classList.add('is-still')
      return () => {
        window.removeEventListener('scroll', onScroll)
        hero.removeEventListener('click', onHeroClick)
      }
    }
    el.classList.add('is-moving')

    // weighted scrolling
    const lenis = new Lenis({ duration: 1.05 })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)

    // the plain-text figures become rolling counters
    const pay = q('.pay')
    const setScope = makeOdometer(q('.scope .num'), '##')
    const setRating = makeOdometer(q('.num', pay), '#.#')
    const setCount = makeOdometer(q('.count', pay), '###,###')
    const setReach = makeOdometer(q('.reach .od'), '#.#', 2)
    const drawDownloads = (v: number) => {
      setCount(v)
      pay.style.setProperty('--p', `${(v / TO) * 100}%`)
    }
    setScope(0)
    setRating(35)
    drawDownloads(FROM)
    setReach(0)

    const wide = window.matchMedia('(min-width: 900px)').matches

    const ctx = gsap.context(() => {
      // the curtain and the hero's entrance are plain CSS (.motion in styles.css),
      // so they run at once and never wait for this script

      // the switch flips twice as a hard cut (under five seconds of motion), then rests on "with"
      flips = gsap.timeline({ repeat: 1, delay: 2.4 }).call(flip, undefined, 1.3)

      // leaving the hero: AI swells, the headline slides off
      const leave = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.4 }
      gsap.to('.ai', { scale: 1.45, xPercent: 8, ease: 'none', scrollTrigger: leave })
      gsap.to('.h-top', { xPercent: -30, ease: 'none', scrollTrigger: leave })
      gsap.to('.h-mid', { xPercent: 40, ease: 'none', scrollTrigger: leave })

      // a reading-progress line across the top
      gsap.fromTo('.progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })

      // a number scene counts on its own as it arrives. On a wide screen it also
      // holds for under half a screen, unless it is taller than the window.
      const pop = { scale: 1, duration: 0.45, ease: 'back.out(2.2)' }
      const scenes: Record<string, (tl: gsap.core.Timeline, s: HTMLElement) => void> = {
        scope: (tl, s) => {
          const v = { n: 0 }
          tl.to(v, { n: 60, duration: 1.3, ease: 'power2.out', onUpdate: () => setScope(v.n) })
            .fromTo(q('.num', s), { '--w': 200, '--wd': 75, '--t': 0 }, { '--w': 800, '--wd': 100, '--t': 1, duration: 1.3, ease: 'power2.out' }, 0)
            .from(qa('.label .line > span', s), { yPercent: 110, stagger: 0.08, duration: 0.7, ease: 'power4.out' }, 0.1)
            .fromTo(q('.badge', s), { scale: 0, rotate: -60 }, { ...pop, rotate: -10 }, 1.1)
        },
        pay: (tl, s) => {
          const r = { n: 35 }
          const d = { n: FROM }
          tl.to(r, { n: 45, duration: 1, ease: 'none', onUpdate: () => setRating(r.n) })
            .fromTo(q('.num', s), { '--w': 200, '--wd': 75, '--t': 0 }, { '--w': 800, '--wd': 100, '--t': 1, duration: 1, ease: 'none' }, 0)
            .fromTo(q('.dot', s), { left: '62.5%' }, { left: '87.5%', duration: 1, ease: 'none' }, 0)
            .fromTo(q('.trail', s), { scaleX: 0 }, { scaleX: 1, duration: 1, ease: 'none' }, 0)
            .fromTo(q('.badge', s), { scale: 0, rotate: -60 }, { ...pop, rotate: 12 }, 0.2)
            .to(d, { n: TO, duration: 1.5, ease: 'power3.in', onUpdate: () => drawDownloads(d.n) }, 0.9)
        },
        reach: (tl, s) => {
          const v = { n: 0 }
          tl.to(v, { n: 12, duration: 1.2, ease: 'power2.out', onUpdate: () => setReach(v.n) })
            .fromTo(q('.num', s), { scale: 0.55 }, { scale: 1, duration: 1.2, ease: 'power3.out' }, 0)
            .fromTo(q('.badge', s), { scale: 0, rotate: -60 }, { ...pop, rotate: 12 }, 1)
        },
      }

      // set the page up from top to bottom, so every trigger is measured after the holds above it
      sections.forEach((section) => {
        qa('.scene', section).forEach((s) => {
          const kind = Object.keys(scenes).find((k) => s.classList.contains(k))!
          const tl = gsap.timeline({ paused: true })
          scenes[kind](tl, s)
          // the hold is position: sticky, which the browser does not count as content jumping
          const hold = s.parentElement!
          if (wide && s.offsetHeight <= window.innerHeight + 2) hold.classList.add('held')
          ScrollTrigger.create({ trigger: hold, start: wide ? 'top 30%' : 'top 75%', once: true, onEnter: () => tl.play() })
        })

        // paragraphs go from grey to full colour as they are read; both states pass contrast
        qa('.reveal', section).forEach((p) => {
          gsap.fromTo(
            p.querySelectorAll('.w'),
            { '--r': 0 },
            { '--r': 1, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: p, start: 'top 100%', end: 'bottom 70%', scrub: 0.3 } },
          )
        })

        qa('.title', section).forEach((h2) => {
          gsap.from(h2.querySelectorAll('.word'), {
            yPercent: 110,
            stagger: 0.05,
            duration: 1,
            ease: 'power4.out',
            scrollTrigger: { trigger: h2, start: 'top 88%' },
          })
          gsap.fromTo(h2, { xPercent: 4 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: h2, start: 'top bottom', end: 'top 30%', scrub: 0.4 } })
        })

        // pictures land with their own tilt
        qa('.shot', section).forEach((shot) => {
          const tilt = Number(shot.dataset.tilt)
          gsap.fromTo(
            shot,
            { rotate: tilt * 3, yPercent: 25, opacity: 0 },
            { rotate: tilt, yPercent: 0, opacity: 1, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: shot.parentElement, start: 'top 85%' } },
          )
        })

        qa('.shout .line > span', section).forEach((line, i) => {
          gsap.from(line, { yPercent: 110, duration: 1, ease: 'power4.out', delay: i * 0.09, scrollTrigger: { trigger: section, start: 'top 55%' } })
        })
      })
    }, root)

    // late fonts can move the page; measure the scroll scenes again
    let alive = true
    document.fonts.ready.then(() => alive && ScrollTrigger.refresh())

    // controls lean towards a mouse pointer
    const cleanups: (() => void)[] = []
    if (window.matchMedia('(pointer: fine)').matches) {
      qa('[data-magnetic]').forEach((m) => {
        const lean = (e: PointerEvent) => {
          const r = m.getBoundingClientRect()
          gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.4 })
        }
        const rest = () => gsap.to(m, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.4)' })
        m.addEventListener('pointermove', lean)
        m.addEventListener('pointerleave', rest)
        cleanups.push(() => {
          m.removeEventListener('pointermove', lean)
          m.removeEventListener('pointerleave', rest)
        })
      })
    }

    return () => {
      alive = false
      window.removeEventListener('scroll', onScroll)
      hero.removeEventListener('click', onHeroClick)
      cleanups.forEach((fn) => fn())
      gsap.ticker.remove(tick)
      lenis.destroy()
      lenisRef.current = null
      ctx.revert()
      qa('.hold').forEach((h) => h.classList.remove('held'))
      el.classList.remove('is-moving')
    }
  }, [])

  /** travel to a chapter: scroll, move keyboard focus there, and record it in the address */
  const go = (id: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    if (lenisRef.current) lenisRef.current.scrollTo(id === 'top' ? 0 : target, { duration: 1.4 })
    else target.scrollIntoView()
    target.setAttribute('tabindex', '-1')
    target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
    target.focus({ preventScroll: true })
    history.pushState(null, '', `#${id}`)
  }

  const mail = `mailto:${contact.email}`
  const wrote = () => trackContact(SLUG, 'email')

  return (
    <div className="proto" data-theme="green" ref={root}>
      <div className="intro" aria-hidden="true">
        <p className="name">
          <span>{opening.kicker}</span>
        </p>
      </div>
      <span className="progress" aria-hidden="true" />

      <header className="bar">
        <a className="skip" href="#main">
          {extras.skip}
        </a>
        <a className="me" href="/">
          {opening.kicker}
        </a>
        <nav className="index" aria-label="Chapters">
          {STOPS.map((stop) => (
            <a href={`#${stop.id}`} data-stop={stop.id} key={stop.id} onClick={go(stop.id)}>
              {stop.label}
            </a>
          ))}
        </nav>
        <a className="cta" href={mail} onClick={wrote} data-magnetic>
          {contact.button}
        </a>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" id="top" data-theme="green" data-stop="top">
          <p className="ai" aria-hidden="true">
            <span>AI.</span>
          </p>
          <div className="hero-copy">
            {/* the full headline sits in a visually hidden span so crawlers and
                LLMs read it intact; the animated words (and the giant "AI."
                drawn above the heading) are decorative */}
            <h1>
              <span className="sr">{opening.headline}</span>
              <span className="h-top" aria-hidden="true">
                <span className="line">
                  <span>Digital</span>{' '}
                </span>
                <span className="line">
                  <span>transformation,</span>{' '}
                </span>
              </span>
              <span className="h-mid" aria-hidden="true">
                <span className="opt opt-with">with{' '}</span>
                <span className="or">or{' '}</span>
                <span className="opt opt-without">without{' '}</span>
              </span>
            </h1>
          </div>
        </section>

        <section className="strip" data-theme="green" data-stop="top" aria-label="Results at a glance">
          <ul>
            {extras.results.map((r) => (
              <li key={r.value}>
                <a href={`#${r.chapter}`} onClick={go(r.chapter)}>
                  <strong>
                    {r.from && (
                      <>
                        {r.from} <span aria-hidden="true">→</span>
                        <span className="sr">to</span>{' '}
                      </>
                    )}
                    {r.value}
                  </strong>
                  <span>{r.label}</span>
                  <span className="org">{r.organisation}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="statement" data-theme="green" data-stop="top">
          <Words text={opening.lede} />
        </section>

        <Chapter
          id="pif"
          theme="paper"
          chapter={pif}
          plates={chapterPlates[0]}
          scene={
            <div className="scene scope">
              <Where chapter={pif} />
              <p className="num" aria-hidden="true">
                {extras.scope.value}
              </p>
              <span className="badge" aria-hidden="true">
                {extras.stickers.pif}
              </span>
              <p className="label">
                <span className="sr">{extras.scope.spoken}</span>
                {extras.scope.lines.map((line) => (
                  <span className="line" aria-hidden="true" key={line}>
                    <span>{line}</span>{' '}
                  </span>
                ))}
              </p>
            </div>
          }
        />

        <Chapter
          id="payit"
          theme="teal"
          chapter={payit}
          plates={chapterPlates[1]}
          scene={
            <div className="scene pay">
              <Where chapter={payit} />
              <span className="badge" aria-hidden="true">
                {extras.stickers.payit}
              </span>
              <div className="row rate">
                <p className="num" aria-hidden="true">
                  4.5
                </p>
                <div className="meter">
                  <div className="scale" aria-hidden="true">
                    <span className="trail" />
                    <span className="dot" />
                    {[1, 2, 3, 4, 5].map((n) => (
                      <i key={n} style={{ left: `${(n - 1) * 25}%` }}>
                        {n}
                      </i>
                    ))}
                  </div>
                  <p className="caption">
                    <span className="sr">3.5 to 4.5: </span>
                    {payit.figures[0].label}
                  </p>
                </div>
              </div>
              <div className="row grow">
                <p className="count" aria-hidden="true">
                  350,000
                </p>
                <div className="track" aria-hidden="true">
                  <span className="fill" />
                </div>
                <p className="ends" aria-hidden="true">
                  <span>1,000</span>
                  <span>350,000. {extras.barNote}</span>
                </p>
                <p className="caption">
                  <span className="sr">1,000 to 350,000: </span>
                  {payit.figures[1].label}
                </p>
              </div>
            </div>
          }
        />

        <Chapter
          id="etisalat"
          theme="orange"
          chapter={etisalat}
          plates={chapterPlates[2]}
          scene={
            <div className="scene reach">
              <Where chapter={etisalat} />
              <p className="num" aria-hidden="true">
                <span className="od">1.2</span>
                <span>M</span>
              </p>
              <span className="badge" aria-hidden="true">
                {extras.stickers.etisalat}
              </span>
              <p className="caption">
                <span className="sr">{etisalat.figures[0].value} </span>
                {etisalat.figures[0].label}
              </p>
            </div>
          }
        />

        <section className="method" id="method" data-theme="green" data-stop="method" aria-labelledby="method-title">
          <Title id="method-title" text={method.title} />
          <Words className="big lead" text={method.intro} />
          <ul className="habits">
            {method.points.map((point) => (
              <li key={point.title}>
                <h3>{point.title}</h3>
                <Words text={point.text} />
                {'link' in point && point.link && (
                  <a className="out" href={point.link.href} target="_blank" rel="noopener">
                    {point.link.text}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="background" id="background" data-theme="paper" data-stop="background" aria-labelledby="background-title">
          <Title id="background-title" text={foundations.title} />
          <div className="before">
            <Shot plate={gatePlate} kind="gate" tilt={-4} />
            <Words className="big" text={foundations.text} />
          </div>
          <div className="facts">
            <div>
              <h3 className="chip">{education.title}</h3>
              <ul className="edu">
                {education.items.map((item) => (
                  <li key={item.year + item.name}>
                    <strong>{item.year}</strong>
                    <span>{item.name}</span>
                    <span className="school">{item.school}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="chip">{about.title}</h3>
              <Words className="big brief" text={about.text} />
            </div>
          </div>
        </section>

        <section className="faq" id="faq" data-theme="paper" data-stop="faq" aria-labelledby="faq-title">
          <Title id="faq-title" text={faq.title} />
          <ul className="qa">
            {faq.items.map((item) => (
              <li key={item.q}>
                <h3>{item.q}</h3>
                <p>{item.a}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="close" id="contact" data-theme="yellow" data-stop="contact" aria-labelledby="contact-title">
          <a className="seal" href={mail} onClick={wrote} aria-label={`${contact.button} by email`} data-magnetic>
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="seal-path" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
              </defs>
              <text>
                <textPath href="#seal-path" textLength="486">
                  {contact.button} / {contact.button} /
                </textPath>
              </text>
            </svg>
          </a>
          <h2 className="shout" id="contact-title" aria-label={contact.title}>
            {['Start a', 'conversation'].map((line) => (
              <span className="line" aria-hidden="true" key={line}>
                <span>{line}</span>{' '}
              </span>
            ))}
          </h2>
          <div className="close-foot">
            <p className="lede">{contact.text}</p>
            <p className="links">
              <a href={mail} onClick={wrote} data-magnetic>
                {contact.email}
              </a>
              <a href={contact.linkedin} rel="noopener" data-magnetic>
                LinkedIn
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="foot" data-theme="yellow">
        <nav aria-label="The rest of the site">
          {extras.site.map((page) => (
            <a href={page.href} key={page.href}>
              {page.label}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  )
}
