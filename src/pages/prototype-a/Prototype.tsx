import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { chapters, contact, opening } from '../digital-transformation/copy'
import { chapterPlates, type Plate } from '../digital-transformation/images'
import { makeOdometer } from './odometer'

gsap.registerPlugin(ScrollTrigger)

/**
 * Direction A, round five: the loud look, after the UX review.
 * One fixed header, each section owns its colours, number scenes count on
 * their own and pin for under half a screen, no looping motion.
 * Words come from the approved copy. New or re-cut words, for Guilherme to
 * approve: the results strip labels, the PIF scope figure and its label, the
 * three stickers, "The bar is drawn to scale.", the chapter-index labels.
 */
const [pif, payit, etisalat] = chapters
const FROM = 1000
const TO = 350000
const STOPS = [
  { id: 'top', label: 'Opening', now: '' },
  { id: 'pif', label: 'PIF', now: 'PIF, 1 of 3' },
  { id: 'payit', label: 'payit', now: 'payit, 2 of 3' },
  { id: 'etisalat', label: 'Etisalat', now: 'Etisalat, 3 of 3' },
  { id: 'contact', label: 'Contact', now: '' },
]
const RESULTS = [
  { id: 'pif', value: '60', label: 'portfolio companies’ websites checked against the Fund’s brand', org: pif.organisation },
  { id: 'payit', value: '3.5 → 4.5', label: 'payit app rating, in 30 days', org: payit.organisation },
  { id: 'payit', value: '350,000', label: 'payit downloads, up from 1,000', org: payit.organisation },
  { id: 'etisalat', value: '1.2M', label: 'people using Smiles, the loyalty app', org: etisalat.organisation },
]

/** long copy reads better in short paragraphs: three sentences each */
function paragraphs(text: string) {
  const sentences = text.split(/(?<=\.)\s+/)
  const out: string[] = []
  for (let i = 0; i < sentences.length; i += 3) out.push(sentences.slice(i, i + 3).join(' '))
  return out
}

/** a paragraph whose words brighten as it is read */
function Words({ text }: { text: string }) {
  return (
    <p className="reveal">
      {text.split(' ').map((word, i) => (
        <span className="w" key={i}>
          {word}{' '}
        </span>
      ))}
    </p>
  )
}

/** a chapter's story: tilted title, the result set large, two columns, a collage */
function Story({ chapter, plates, theme, stop }: { chapter: (typeof chapters)[number]; plates: Plate[]; theme: string; stop: string }) {
  const one = plates.length === 1
  return (
    <section className="story" data-theme={theme} data-stop={stop}>
      <h2 aria-label={chapter.title}>
        {chapter.title.split(' ').map((word, i) => (
          <span className="mask" aria-hidden="true" key={i}>
            <span className="word">{word}</span>
          </span>
        ))}
      </h2>
      <div className="result">
        <h3>What changed</h3>
        <Words text={chapter.result} />
      </div>
      <div className="cols">
        <div>
          <h3>The situation</h3>
          <Words text={chapter.situation} />
        </div>
        <div>
          <h3>What I did</h3>
          {paragraphs(chapter.work).map((text) => (
            <Words text={text} key={text} />
          ))}
        </div>
      </div>
      <div className={one ? 'shots one' : 'shots'}>
        {plates.map((plate, i) => (
          <figure
            className={`shot ${one ? 'solo' : i === 0 ? 's1' : 's2'}${plate.narrow ? ' narrow' : ''}`}
            data-tilt={i === 0 ? -4 : 5}
            key={plate.src}
          >
            <img src={plate.src} alt={plate.alt} width={plate.width} height={plate.height} loading="lazy" />
            <figcaption>{plate.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export default function Prototype() {
  const root = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)

  useLayoutEffect(() => {
    const el = root.current!
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const q = <T extends HTMLElement = HTMLElement>(sel: string) => el.querySelector<T>(sel)!
    const qa = <T extends HTMLElement = HTMLElement>(sel: string, from: ParentNode = el) => Array.from(from.querySelectorAll<T>(sel))

    // the counters exist with or without motion
    const setScope = makeOdometer(q('.scope .num'), '##')
    const setRating = makeOdometer(q('.pay .num'), '#.#')
    const setCount = makeOdometer(q('.pay .count'), '###,###')
    const setReach = makeOdometer(q('.reach .od'), '#.#', 2)
    const pay = q('.pay')
    const drawDownloads = (v: number) => {
      setCount(v)
      pay.style.setProperty('--p', `${(v / TO) * 100}%`)
    }

    // where are we? drives the header's colours, the chapter index and the phone label
    const themed = qa('[data-theme]')
    const marks = qa('.index a')
    const now = q('.now')
    const onScroll = () => {
      let current = themed[0]
      for (const section of themed) if (section.getBoundingClientRect().top <= 72) current = section
      el.dataset.theme = current.dataset.theme
      const stop = current.dataset.stop
      marks.forEach((m) => {
        const on = m.dataset.stop === stop
        m.classList.toggle('is-on', on)
        if (on) m.setAttribute('aria-current', 'true')
        else m.removeAttribute('aria-current')
      })
      now.textContent = STOPS.find((s) => s.id === stop)?.now ?? ''
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    // the hero switch: with AI (solid) or without (outline). Click flips it too.
    const hero = q('.hero')
    const flip = () => hero.classList.toggle('is-without')
    hero.addEventListener('click', flip)

    if (still) {
      el.classList.add('is-still')
      setScope(60)
      setRating(45)
      drawDownloads(TO)
      setReach(12)
      return () => {
        window.removeEventListener('scroll', onScroll)
        hero.removeEventListener('click', flip)
      }
    }

    // weighted scrolling
    const lenis = new Lenis({ duration: 1.05 })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(tick)

    setScope(0)
    setRating(35)
    drawDownloads(FROM)
    setReach(0)

    const ctx = gsap.context(() => {
      // intro: a short curtain, then the hero arrives. Scrolling is never locked.
      gsap
        .timeline()
        .from('.intro .name > span', { yPercent: 110, duration: 0.45, ease: 'power4.out' })
        .to('.intro', { yPercent: -100, duration: 0.7, ease: 'power4.inOut' }, 0.6)
        .from('.ai', { yPercent: 60, scale: 0.7, duration: 1.1, ease: 'power4.out' }, 0.7)
        .from('.hero .line > span', { yPercent: 110, duration: 0.9, ease: 'power4.out', stagger: 0.08 }, 0.85)
        .from('.opt, .or', { xPercent: -120, duration: 0.8, ease: 'power4.out', stagger: 0.08 }, 1.05)
        .from('.who', { opacity: 0, y: 20, duration: 0.6, clearProps: 'all' }, 1.4)
        .set('.intro', { display: 'none' })

      // the switch flips six times as a hard cut, then rests on "with"
      gsap.timeline({ repeat: 5, delay: 2.6 }).call(flip, undefined, 1.5)

      // leaving the hero: AI swells, the headline slides off
      const leave = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.4 }
      gsap.to('.ai', { scale: 1.45, xPercent: 8, ease: 'none', scrollTrigger: leave })
      gsap.to('.h-top', { xPercent: -30, ease: 'none', scrollTrigger: leave })
      gsap.to('.h-mid', { xPercent: 40, ease: 'none', scrollTrigger: leave })

      // a reading-progress line across the top
      gsap.fromTo('.progress', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } })

      // a number scene counts on its own as it arrives, and holds for under half a screen
      const scene = (sel: string, build: (tl: gsap.core.Timeline) => void) => {
        const tl = gsap.timeline({ paused: true })
        build(tl)
        ScrollTrigger.create({ trigger: sel, start: 'top 45%', once: true, onEnter: () => tl.play() })
        ScrollTrigger.create({ trigger: sel, start: 'top top', end: '+=45%', pin: true })
      }
      const pop = { scale: 1, duration: 0.45, ease: 'back.out(2.2)' }

      const scenes: Record<string, () => void> = {
        scope: () => {
          const v = { n: 0 }
          scene('.scope', (tl) =>
            tl
              .to(v, { n: 60, duration: 1.3, ease: 'power2.out', onUpdate: () => setScope(v.n) })
              .to('.scope .num', { '--w': 800, '--wd': 100, '--t': 1, duration: 1.3, ease: 'power2.out' }, 0)
              .from('.scope .label .line > span', { yPercent: 110, stagger: 0.08, duration: 0.7, ease: 'power4.out' }, 0.1)
              .fromTo('.scope .badge', { scale: 0, rotate: -60 }, { ...pop, rotate: -10 }, 1.1),
          )
        },
        pay: () => {
          const r = { n: 35 }
          const d = { n: FROM }
          scene('.pay', (tl) =>
            tl
              .to(r, { n: 45, duration: 1, ease: 'none', onUpdate: () => setRating(r.n) })
              .to('.pay .num', { '--w': 800, '--wd': 100, '--t': 1, duration: 1, ease: 'none' }, 0)
              .to('.pay .dot', { left: '87.5%', duration: 1, ease: 'none' }, 0)
              .to('.pay .trail', { scaleX: 1, duration: 1, ease: 'none' }, 0)
              .fromTo('.pay .badge', { scale: 0, rotate: -60 }, { ...pop, rotate: 12 }, 0.85)
              .to(d, { n: TO, duration: 1.5, ease: 'power3.in', onUpdate: () => drawDownloads(d.n) }, 0.9),
          )
        },
        reach: () => {
          const v = { n: 0 }
          scene('.reach', (tl) =>
            tl
              .to(v, { n: 12, duration: 1.2, ease: 'power2.out', onUpdate: () => setReach(v.n) })
              .fromTo('.reach .num', { scale: 0.55 }, { scale: 1, duration: 1.2, ease: 'power3.out' }, 0)
              .fromTo('.reach .badge', { scale: 0, rotate: -60 }, { ...pop, rotate: 12 }, 1),
          )
        },
      }

      // set the page up from top to bottom, so every pin is measured after the ones above it
      qa('main > section').forEach((section) => {
        const kind = Object.keys(scenes).find((k) => section.classList.contains(k))
        if (kind) scenes[kind]()

        // paragraphs brighten as they are read, from a state that is already legible
        qa('.reveal', section).forEach((p) => {
          gsap.fromTo(
            p.querySelectorAll('.w'),
            { opacity: 0.55 },
            { opacity: 1, ease: 'none', stagger: 0.05, scrollTrigger: { trigger: p, start: 'top 100%', end: 'bottom 70%', scrub: 0.3 } },
          )
        })

        qa('.story h2', section.parentElement!).filter((h2) => section.contains(h2)).forEach((h2) => {
          gsap.from(h2.querySelectorAll('.word'), {
            yPercent: 110,
            stagger: 0.05,
            duration: 1,
            ease: 'power4.out',
            scrollTrigger: { trigger: h2, start: 'top 88%' },
          })
          gsap.fromTo(h2, { xPercent: 4 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: h2, start: 'top bottom', end: 'top 30%', scrub: 0.4 } })
        })

        // the collage: each picture lands with its own tilt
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
      hero.removeEventListener('click', flip)
      cleanups.forEach((fn) => fn())
      gsap.ticker.remove(tick)
      lenis.destroy()
      ctx.revert()
    }
  }, [])

  /** travel to a chapter: scroll, move keyboard focus there, and record it in the address */
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    const target = document.getElementById(id)
    if (!target) return
    if (lenisRef.current) lenisRef.current.scrollTo(id === 'top' ? 0 : target, { duration: 1.4 })
    else target.scrollIntoView()
    target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
    history.replaceState(null, '', `#${id}`)
  }

  const mail = `mailto:${contact.email}`

  return (
    <div className="proto" data-theme="green" ref={root}>
      <div className="intro" aria-hidden="true">
        <p className="name">
          <span>{opening.kicker}</span>
        </p>
      </div>
      <span className="progress" aria-hidden="true" />

      <header className="bar">
        <a className="me" href="#top" onClick={go('top')}>
          {opening.kicker}
          <span className="now" />
        </a>
        <nav className="index" aria-label="Chapters">
          {STOPS.map((stop) => (
            <a href={`#${stop.id}`} data-stop={stop.id} key={stop.id} onClick={go(stop.id)}>
              {stop.label}
            </a>
          ))}
        </nav>
        <a className="cta" href={mail} data-magnetic>
          {contact.button}
        </a>
      </header>

      <main>
        <section className="hero" id="top" data-theme="green" data-stop="top">
          <p className="ai" aria-hidden="true">
            <span className="ai-solid">AI.</span>
            <span className="ai-line">AI.</span>
          </p>
          <h1 aria-label={opening.headline}>
            <span className="h-top" aria-hidden="true">
              <span className="line">
                <span>Digital</span>
              </span>
              <span className="line">
                <span>transformation,</span>
              </span>
            </span>
            <span className="h-mid" aria-hidden="true">
              <span className="opt opt-with">with</span>
              <span className="or">or</span>
              <span className="opt opt-without">without</span>
            </span>
          </h1>
          <p className="who">
            <strong>{opening.kicker}</strong>
            <span>{opening.role}</span>
            <span>{opening.place}</span>
          </p>
        </section>

        <section className="strip" data-theme="green" data-stop="top" aria-label="Results at a glance">
          <ul>
            {RESULTS.map((r) => (
              <li key={r.value}>
                <a href={`#${r.id}`} onClick={go(r.id)}>
                  <strong>{r.value}</strong>
                  <span>{r.label}</span>
                  <em>{r.org}</em>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section className="statement" data-theme="green" data-stop="top">
          <Words text={opening.lede} />
        </section>

        <section className="scene scope" id="pif" data-theme="paper" data-stop="pif">
          <p className="where">
            {pif.organisation}, {pif.place}
            <br />
            {pif.period}
          </p>
          <p className="num" aria-hidden="true" />
          <span className="badge" aria-hidden="true">
            3 AI tools built in‑house
          </span>
          <p className="label">
            <span className="sr">About 60 portfolio companies’ websites kept consistent with the Fund’s brand online. Three AI tools built in-house.</span>
            {['portfolio companies', 'kept consistent with', 'the Fund’s brand online'].map((line) => (
              <span className="line" aria-hidden="true" key={line}>
                <span>{line}</span>
              </span>
            ))}
          </p>
        </section>

        <Story chapter={pif} plates={chapterPlates[0]} theme="paper" stop="pif" />

        <section className="scene pay" id="payit" data-theme="teal" data-stop="payit">
          <p className="where">
            {payit.organisation}, {payit.place}
            <br />
            {payit.period}
          </p>
          <span className="badge" aria-hidden="true">
            in 30 days
          </span>
          <div className="row rate">
            <p className="num" aria-hidden="true" />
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
            <p className="count" aria-hidden="true" />
            <div className="track" aria-hidden="true">
              <span className="fill" />
            </div>
            <p className="ends" aria-hidden="true">
              <span>1,000</span>
              <span>350,000. The bar is drawn to scale.</span>
            </p>
            <p className="caption">
              <span className="sr">1,000 to 350,000: </span>
              {payit.figures[1].label}
            </p>
          </div>
        </section>

        <Story chapter={payit} plates={chapterPlates[1]} theme="teal" stop="payit" />

        <section className="scene reach" id="etisalat" data-theme="orange" data-stop="etisalat">
          <p className="where">
            {etisalat.organisation}, {etisalat.place}
            <br />
            {etisalat.period}
          </p>
          <p className="num" aria-hidden="true">
            <span className="od" />
            <span>M</span>
          </p>
          <span className="badge" aria-hidden="true">
            rated 4.6
          </span>
          <p className="caption">
            <span className="sr">{etisalat.figures[0].value} </span>
            {etisalat.figures[0].label}
          </p>
        </section>

        <Story chapter={etisalat} plates={chapterPlates[2]} theme="orange" stop="etisalat" />

        <section className="close" id="contact" data-theme="yellow" data-stop="contact">
          <a className="seal" href={mail} aria-label={`${contact.button} by email`} data-magnetic>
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
          <h2 className="shout" aria-label={contact.button}>
            {['Start a', 'conversation'].map((line) => (
              <span className="line" aria-hidden="true" key={line}>
                <span>{line}</span>
              </span>
            ))}
          </h2>
          <div className="close-foot">
            <p className="lede">{contact.text}</p>
            <p className="links">
              <a href={mail} data-magnetic>
                {contact.email}
              </a>
              <a href={contact.linkedin} rel="noopener" data-magnetic>
                LinkedIn
              </a>
            </p>
          </div>
        </section>
      </main>
    </div>
  )
}
