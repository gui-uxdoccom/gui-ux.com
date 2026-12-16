import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource-variable/instrument-sans/wght.css'
import 'lenis/dist/lenis.css'
import './styles.css'
import Page from './Page'
import { initAnalytics } from '@/lib/analytics'

const rootEl = document.getElementById('root')!
const app = (
  <StrictMode>
    <Page />
  </StrictMode>
)

if ('__PRERENDER__' in window) {
  // the build (scripts/prerender.mjs) asks for HTML that React can take over later
  import('react-dom/server').then(({ renderToString }) => {
    rootEl.innerHTML = renderToString(app)
  })
} else if (rootEl.hasChildNodes()) {
  // the visitor already sees the prerendered page: keep it and bring it to life
  hydrateRoot(rootEl, app)
} else {
  createRoot(rootEl).render(app)
}

initAnalytics()
