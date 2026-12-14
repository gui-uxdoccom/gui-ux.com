import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource-variable/instrument-sans/wght.css'
import 'lenis/dist/lenis.css'
import './styles.css'
import Page from './Page'
import { initAnalytics } from '@/lib/analytics'

const rootEl = document.getElementById('root')!
// the build prerenders static HTML into #root for crawlers and first paint;
// clear it before React mounts so nothing is duplicated
if (rootEl.hasChildNodes()) rootEl.innerHTML = ''

createRoot(rootEl).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)

initAnalytics()
