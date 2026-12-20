import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { trackContact } from '@/lib/analytics'
import { background, chapters, contact, faq, hero, lessons, ui, type Chapter } from './copy'
import { plates, type Plate } from './images'

gsap.registerPlugin(ScrollTrigger)

/**
 * /ai-transformation/: one field of particles sits behind the page and becomes
 * what each chapter is about (see DESIGN.md).
 * Without JavaScript, in the prerendered HTML and with reduced motion the page
 * is complete and still. The particle engine (three.js) loads after the text,
 * and the page works without it.
 */
const SLUG = 'ai-transformation'

type RGB = [number, number, number]
const rgb = (hex: string): RGB => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as RGB
const COLORS: Record<string, string> = { caramelo: '#ff7a3d', 'brand-monitor': '#4fe0c4', 'editor-flow': '#ffd84a' }

// one entry per shape: hero cloud, three chapters, the knot, the ring
const HOTS = ['#ff7a3d', ...chapters.map((c) => COLORS[c.id]), '#4fe0c4', '#ff7a3d'].map(rgb)
const WIDE_X = [1.28, 1.28, 1.28, 1.28, -1.28, 0]

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const mix = (a: number, b: number, t: number) => a + (b - a) * t

function Shot({ plate, caption }: { plate: Plate; caption: string }) {
  return (
    <figure className="shot" data-cover>
      <div className="stage">
        <picture>
          {plate.phone && <source media="(max-width: 699px)" srcSet={plate.phone.src} width={plate.phone.width} height={plate.phone.height} />}
          <img
            src={plate.src}
            srcSet={`${plate.small} 800w, ${plate.src} ${plate.width}w`}
            sizes="(min-width: 900px) 62vw, 100vw"
            alt={plate.alt}
            width={plate.width}
            height={plate.height}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}

function ToolChapter({ chapter, shape }: { chapter: Chapter; shape: number }) {
  return (
    <section className="chapter" id={chapter.id} data-stop={chapter.id} aria-labelledby={`${chapter.id}-title`} style={{ ['--hot' as string]: COLORS[chapter.id] }}>
      <div className="tool" data-shape={shape}>
        <div className="panel">
          <p className="where">
            <strong>{chapter.name}</strong> {chapter.where}
          </p>
          <p className="figure">
            <span>{chapter.figure}</span>
          </p>
          <p className="label">{chapter.label}</p>
          <h2 id={`${chapter.id}-title`}>{chapter.title}</h2>
          {chapter.body.map((p) => (
            <p className="body" key={p}>
              {p}
            </p>
          ))}
          {chapter.link && (
            <a className="out" href={chapter.link.href} target="_blank" rel="noopener">
              {chapter.link.text}
            </a>
          )}
        </div>
      </div>
      <Shot plate={plates[chapter.id]} caption={chapter.caption} />
    </section>
  )
}

export default function Page() {
  const root = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const playing = useRef(true)
  const [paused, setPaused] = useState(false)

  useLayoutEffect(() => {
    const el = root.current!
    const qa = <T extends HTMLElement = HTMLElement>(sel: string) => Array.from(el.querySelectorAll<T>(sel))
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const wide = window.matchMedia('(min-width: 900px)')

    // the particle engine arrives after the text has painted; the prerender skips it
    let field: ReturnType<typeof import('./field').createField> | null = null
    let alive = true
    if (!('__PRERENDER__' in window)) {
      import('./field')
        .then(({ createField }) => {
          if (!alive) return
          field = createField(canvas.current!, wide.matches ? 16000 : 6000, still)
          el.classList.add('has-field')
        })
        .catch(() => el.classList.add('no-field')) // no WebGL: the page reads the same without the form
    }

    const lenis = still ? null : new Lenis({ duration: 1.1 })
    lenisRef.current = lenis
    lenis?.on('scroll', ScrollTrigger.update)

    const scenes = qa('[data-shape]')
    const covers = qa('[data-cover]')
    const sections = qa('main [data-stop]')
    const marks = qa('.index a')
    let boxes = { scenes: [] as number[], covers: [] as number[][], knot: [0, 1], stops: [] as number[] }
    const measure = () => {
      const top = (s: Element) => s.getBoundingClientRect().top + window.scrollY
      const knot = scenes[4]
      boxes = {
        scenes: scenes.map(top),
        covers: covers.map((c) => [top(c), top(c) + c.offsetHeight]),
        knot: [top(knot), knot.offsetHeight],
        stops: sections.map(top),
      }
      field?.resize()
    }
    measure()
    const watch = new ResizeObserver(measure) // pictures and fonts move the page as they arrive
    watch.observe(el)
    window.addEventListener('resize', measure)

    let shape = 0
    let clock = 0
    let before = 0
    let shade = -1
    let stop = -1
    let raf = 0
    const frame = (t: number) => {
      lenis?.raf(t)
      const dt = Math.min(0.05, (t - before) / 1000)
      before = t
      if (playing.current) clock += dt
      const vh = window.innerHeight
      const y = window.scrollY

      // which chapter are we in? marks the index
      let at = -1
      boxes.stops.forEach((top, i) => {
        if (top <= y + vh * 0.5) at = i
      })
      if (at !== stop) {
        stop = at
        const id = at < 0 ? '' : sections[at].dataset.stop
        marks.forEach((m) => {
          if (m.dataset.stop !== id) return m.removeAttribute('aria-current')
          m.setAttribute('aria-current', 'location')
          const strip = m.parentElement! // on a phone the index is a sideways strip
          if (strip.scrollWidth > strip.clientWidth) strip.scrollTo({ left: m.offsetLeft - strip.offsetLeft - 16 })
        })
      }

      // each scene pulls the form towards its shape as it rises through the screen
      let target = 0
      for (let i = 1; i < boxes.scenes.length; i++) target += clamp((y + vh * 0.92 - boxes.scenes[i]) / (vh * 0.62))
      shape = still ? Math.round(target) : shape + (target - shape) * 0.09
      const i = Math.min(HOTS.length - 2, Math.floor(shape))
      const f = shape - i
      const hot = HOTS[i].map((c, n) => mix(c, HOTS[i + 1][n], f)) as RGB
      el.style.setProperty('--live', `rgb(${hot.map((c) => Math.round(c * 255)).join(' ')})`)

      // the form steps back while a picture or the background section is on screen
      const covered = boxes.covers.reduce((sum, [a, b]) => sum + Math.max(0, Math.min(b, y + vh) - Math.max(a, y)), 0) / vh
      const opacity = Math.round((1 - clamp(covered * 1.7)) * 100) / 100
      if (opacity !== shade) canvas.current!.style.opacity = String((shade = opacity))

      if (field && opacity > 0) {
        const big = wide.matches
        const last = clamp(shape - 4) // 0..1 while the ring forms
        const aspect = window.innerWidth / vh
        // the Editor Flow shape is the widest one: on a phone, shrink the form to fit while it shows
        const fit = Math.min(1, (0.86 * 1.892 * aspect) / 1.48 / 0.52)
        const small = mix(0.52, 0.82, last) * mix(1, fit, clamp(1 - Math.abs(shape - 3)))
        field.render(
          {
            shape,
            spin: ((y - boxes.knot[0]) / boxes.knot[1]) * Math.PI * 2,
            x: big ? mix(WIDE_X[i], WIDE_X[i + 1], f) * Math.min(1, aspect / 1.6) : 0,
            y: big ? 0 : 0.72 * (1 - last),
            scale: big ? mix(0.92 * Math.min(1, aspect / 1.5), Math.min(1.42, 0.95 * aspect), last) : small,
            hot,
          },
          clock,
        )
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)

    const ctx = gsap.context(() => {
      if (still) return
      // the opening itself is CSS (.motion in styles.css). Leaving the hero, its lines fall away in depth.
      gsap.to('.hero .line', {
        rotateX: -55,
        z: (n: number) => -160 * (3 - n),
        yPercent: -30,
        opacity: 0.1,
        ease: 'none',
        stagger: 0.06,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 15%', scrub: 0.4 },
      })

      // the big figure swings up like a sign
      qa('.figure > span').forEach((n) => {
        gsap.from(n, { rotateX: -95, opacity: 0, duration: 1.1, ease: 'back.out(1.5)', scrollTrigger: { trigger: n.parentElement, start: 'top 88%' } })
      })

      // a screenshot starts lying on its back and stands up as you reach it
      qa('.stage').forEach((stage, n) => {
        gsap.fromTo(
          stage.firstElementChild,
          { rotateX: 52, rotateY: n % 2 ? 16 : -16, rotateZ: n % 2 ? -5 : 5, scale: 0.78 },
          { rotateX: 0, rotateY: 0, rotateZ: 0, scale: 1, ease: 'none', scrollTrigger: { trigger: stage, start: 'top 100%', end: 'top 28%', scrub: 0.5 } },
        )
      })

      // lessons come forward one at a time
      qa('.lessons li').forEach((li) => {
        gsap.from(li, { rotateY: -28, z: -260, opacity: 0, transformOrigin: '100% 50%', duration: 1, ease: 'power3.out', scrollTrigger: { trigger: li, start: 'top 82%' } })
      })
    }, root)

    return () => {
      alive = false
      cancelAnimationFrame(raf)
      watch.disconnect()
      window.removeEventListener('resize', measure)
      ctx.revert()
      lenis?.destroy()
      lenisRef.current = null
      field?.destroy()
      el.classList.remove('has-field')
    }
  }, [])

  /** travel to a chapter: scroll, move keyboard focus there, and record it in the address */
  const go = (id: string) => (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()
    if (lenisRef.current) lenisRef.current.scrollTo(target, { duration: 1.4 })
    else target.scrollIntoView()
    target.setAttribute('tabindex', '-1')
    target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true })
    target.focus({ preventScroll: true })
    history.pushState(null, '', `#${id}`)
  }

  const mail = `mailto:${contact.email}`
  const wrote = () => trackContact(SLUG, 'email')

  return (
    <div className="ai" ref={root}>
      <canvas className="field" ref={canvas} aria-hidden="true" />

      <header className="bar">
        <a className="skip" href="#main">
          {ui.skip}
        </a>
        <a className="mark" href="/">
          {ui.name}
        </a>
        <nav className="index" aria-label="Chapters">
          {ui.index.map((s) => (
            <a href={`#${s.id}`} data-stop={s.id} key={s.id} onClick={go(s.id)}>
              {s.label}
            </a>
          ))}
        </nav>
        <a className="talk" href={mail} onClick={wrote}>
          {contact.button}
        </a>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" id="top" data-shape="0" aria-labelledby="headline">
          <h1 id="headline">
            <span className="sr">{hero.headline.join(' ')}</span>
            {hero.headline.map((line, i) => (
              <span className={['line', 'line hollow', 'line solid'][i]} aria-hidden="true" key={line}>
                <span>{line}</span>{' '}
              </span>
            ))}
          </h1>
          <p className="lede">{hero.introduction}</p>
        </section>

        {chapters.map((chapter, i) => (
          <ToolChapter chapter={chapter} shape={i + 1} key={chapter.id} />
        ))}

        <section className="lessons" id="lessons" data-shape="4" data-stop="lessons" aria-labelledby="lessons-title">
          <div className="panel">
            <h2 id="lessons-title">{lessons.title}</h2>
            <ul>
              {lessons.items.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p className="body">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="background" id="background" data-stop="background" data-cover aria-label="Background">
          <div>
            <h2>{ui.about}</h2>
            <p className="bio">{background.bio}</p>
          </div>
          <div>
            <h2>{ui.education}</h2>
            <ul className="edu">
              {background.education.map((item) => (
                <li key={item.year}>
                  <strong>{item.year}</strong>
                  <span>
                    {item.course}
                    <span className="school">{item.school}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="faq" id="faq" data-stop="faq" data-cover aria-labelledby="faq-title">
          <h2 id="faq-title">{faq.title}</h2>
          <ul>
            {faq.items.map((item) => (
              <li key={item.q}>
                <h3>{item.q}</h3>
                <p className="body">{item.a}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="close" id="contact" data-shape="5" data-stop="contact" aria-labelledby="contact-title">
          <p className="closing">{contact.closing}</p>
          <h2 id="contact-title">
            <a className="shout" href={mail} onClick={wrote}>
              Start a <br />
              conversation
            </a>
          </h2>
          <p className="links">
            <a href={mail} onClick={wrote}>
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
        <button
          className="pause"
          type="button"
          onClick={() => {
            playing.current = paused
            setPaused(!paused)
          }}
        >
          {paused ? ui.play : ui.pause}
        </button>
      </footer>
    </div>
  )
}
