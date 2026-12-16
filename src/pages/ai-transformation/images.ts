/**
 * Pictures for /ai-transformation/, one per chapter, keyed by chapter id.
 * Caramelo and the brand monitor are the real layouts redrawn with sample
 * figures and no organisation name (sources in images/originals/). Editor Flow
 * is the product's own public screenshot, with its demo company.
 * The .webp files are made by scripts/page-images.mjs.
 */
import caramelo from './images/caramelo-weekly-sample-full.webp'
import carameloSmall from './images/caramelo-weekly-sample-800.webp'
import monitor from './images/brand-monitor-sample-full.webp'
import monitorSmall from './images/brand-monitor-sample-800.webp'
import review from './images/editor-flow-review-full.webp'
import reviewSmall from './images/editor-flow-review-800.webp'
import reviewPhone from './images/editor-flow-review-phone-full.webp'

export type Plate = {
  src: string
  small: string
  width: number
  height: number
  alt: string
  /** a closer crop for phones, where the whole screen would be too small to read */
  phone?: { src: string; width: number; height: number }
}

export const plates: Record<string, Plate> = {
  caramelo: {
    src: caramelo,
    small: carameloSmall,
    width: 1056,
    height: 1035,
    alt: 'A chat message from Caramelo: sessions rose 12.4%, then six website figures with their weekly change, and three points to look at.',
  },
  'brand-monitor': {
    src: monitor,
    small: monitorSmall,
    width: 1200,
    height: 699,
    alt: 'The brand monitor: 60 websites audited, 53 compliant, 4 non-compliant and 3 with a missing link, followed by four companies and what each needs to fix.',
  },
  'editor-flow': {
    src: review,
    small: reviewSmall,
    width: 1800,
    height: 1125,
    phone: { src: reviewPhone, width: 1120, height: 740 },
    alt: 'The Editor Flow review screen: a draft with numbered sources, a note field for the author, and buttons to approve or request changes.',
  },
}
