/**
 * Pictures for /digital-transformation/. All real, per DESIGN.md.
 * Photos are cropped, resized and stripped of hidden data (location, camera).
 * The assistant digest is the real layout redrawn with sample figures and no
 * organisation name; its caption says so. Captions are new words: they need
 * Guilherme's approval like the rest of the copy.
 * The .webp files are made from images/originals/ by scripts/page-images.mjs.
 */
import digestSmall from './images/assistant-digest-sample-800.webp'
import digest from './images/assistant-digest-sample-full.webp'
import standSmall from './images/payit-gitex-stand-800.webp'
import stand from './images/payit-gitex-stand-full.webp'
import teamSmall from './images/payit-gitex-team-800.webp'
import team from './images/payit-gitex-team-full.webp'
import workshopSmall from './images/etisalat-workshop-800.webp'
import workshop from './images/etisalat-workshop-full.webp'
import machineSmall from './images/etisalat-payment-machine-sketch-800.webp'
import machine from './images/etisalat-payment-machine-sketch-full.webp'
import gate from './images/smart-gate-model-full.webp'

/** `small` is the same picture 800 px wide, for phones */
export type Plate = { src: string; small?: string; width: number; height: number; alt: string; caption: string; narrow?: boolean }

/** per chapter, in chapter order */
export const chapterPlates: Plate[][] = [
  [
    {
      src: digest,
      small: digestSmall,
      width: 1056,
      height: 1035,
      narrow: true,
      alt: 'A chat message from the analytics assistant: one headline finding, six website figures with their weekly change, and three points that need attention.',
      caption: 'The weekly summary from the analytics assistant, as it arrives in chat. Sample data.',
    },
  ],
  [
    {
      src: stand,
      small: standSmall,
      width: 1400,
      height: 1063,
      alt: 'The payit exhibition stand, with a banner reading “Get AED 50 off your first purchase”.',
      caption: 'The payit stand at GITEX Shopper, October 2018.',
    },
    {
      src: team,
      small: teamSmall,
      width: 1400,
      height: 788,
      alt: 'Thirteen members of the payit team gathered at the stand, several in payit T-shirts.',
      caption: 'The payit team at the stand.',
    },
  ],
  [
    {
      src: workshop,
      small: workshopSmall,
      width: 1400,
      height: 933,
      alt: 'A designer placing sticky notes on a glass wall during a workshop.',
      caption: 'A workshop at the Etisalat Design Studio, October 2016.',
    },
    {
      src: machine,
      small: machineSmall,
      width: 900,
      height: 1077,
      narrow: true,
      alt: 'A sketch of a person using a tall payment kiosk with an upright touchscreen.',
      caption: 'A concept sketch of the Etisalat Payment Machine.',
    },
  ],
]

export const gatePlate: Plate = {
  src: gate,
  width: 674,
  height: 818,
  narrow: true,
  alt: 'A full-size model of an airport gate and its kiosk, built from white and green foam board in an office.',
  caption: 'The Smart Gate as a styrofoam model, at emaratech in Dubai.',
}
