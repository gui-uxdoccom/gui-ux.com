import { createRoot } from 'react-dom/client'
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource-variable/instrument-sans/wght.css'
import 'lenis/dist/lenis.css'
import './styles.css'
import Prototype from './Prototype'

// No StrictMode and no analytics: this is a throwaway design prototype.
createRoot(document.getElementById('root')!).render(<Prototype />)
