/**
 * Pictures for /digital-transformation/. All real, per DESIGN.md.
 * Photos are cropped, resized and stripped of hidden data (location, camera).
 * The assistant digest is the real layout redrawn with sample figures and no
 * organisation name; its caption says so. Captions are new words: they need
 * Guilherme's approval like the rest of the copy.
 */
import digest from './images/assistant-digest-sample.png'
import stand from './images/payit-gitex-stand.jpg'
import team from './images/payit-gitex-team.jpg'
import workshop from './images/etisalat-workshop.jpg'
import machine from './images/etisalat-payment-machine-sketch.jpg'
import gate from './images/smart-gate-model.jpg'

export type Plate = { src: string; width: number; height: number; alt: string; caption: string; narrow?: boolean }

/** per chapter, in chapter order */
export const chapterPlates: Plate[][] = [
  [
    {
      src: digest,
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
      width: 1400,
      height: 1063,
      alt: 'The payit exhibition stand, with a banner reading “Get AED 50 off your first purchase”.',
      caption: 'The payit stand at GITEX Shopper, October 2018.',
    },
    {
      src: team,
      width: 1400,
      height: 788,
      alt: 'Thirteen members of the payit team gathered at the stand, several in payit T-shirts.',
      caption: 'The payit team at the stand.',
    },
  ],
  [
    {
      src: workshop,
      width: 1400,
      height: 933,
      alt: 'A designer placing sticky notes on a glass wall during a workshop.',
      caption: 'A workshop at the Etisalat Design Studio, October 2016.',
    },
    {
      src: machine,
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
