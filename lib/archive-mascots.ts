import type { Competition } from '@/lib/archive-types'

export type ArchiveMascot = {
  src: string
  alt: string
  name: string
}

const base = '/images/archive-mascots'

export const archiveMascots: Record<Competition, ArchiveMascot> = {
  ioaa: {
    src: `${base}/ioaa.png`,
    alt: 'An armillary sphere with small stars caught between its rings',
    name: 'Armillary sphere',
  },
  owao: {
    src: `${base}/owao.png`,
    alt: 'An open round doorway framing a crescent moon and stars',
    name: 'Open sky',
  },
  iao: {
    src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/medv_66ccff-laz8FH7rb33ILODZGdg3B4w0K7vBiT.gif',
    alt: 'A polar bear outline trailing the Big Dipper across the sky',
    name: 'Ursa Major',
  },
  inao: {
    src: `${base}/inao.png`,
    alt: 'A peacock with stars scattered across its fanned tail',
    name: 'Peacock',
  },
  bdoaa: {
    src: `${base}/bdoaa.png`,
    alt: 'A Bengal tiger sitting beneath a trail of stars',
    name: 'Bengal tiger',
  },
  caao: {
    src: `${base}/caao.png`,
    alt: 'A maple leaf with a constellation threaded along its veins',
    name: 'Maple leaf',
  },
  usaao: {
    src: `${base}/usaao.png`,
    alt: 'A bald eagle in flight trailing a constellation from its wings',
    name: 'Bald eagle',
  },
  baao: {
    src: `${base}/baao.png`,
    alt: 'Standing stones on a low hill beneath the stars',
    name: 'Standing stones',
  },
  czech: {
    src: `${base}/czech.png`,
    alt: 'The Prague astronomical clock dial with two small stars beside it',
    name: 'Astronomical clock',
  },
  arao: {
    src: `${base}/arao.png`,
    alt: 'A Sputnik satellite floating beside a few stars',
    name: 'Sputnik',
  },
  aoac: {
    src: `${base}/aoac.png`,
    alt: 'A prism splitting a starlight beam into a fan of rays',
    name: 'Prism',
  },
  ioaajr: {
    src: `${base}/ioaajr.png`,
    alt: 'A small owl perched on a telescope tube surrounded by stars',
    name: 'Little owl',
  },
  iran: {
    src: `${base}/iran.png`,
    alt: 'A Persian archway framing a crescent moon and stars',
    name: 'Persian arch',
  },
  jao: {
    src: `${base}/jao.png`,
    alt: 'Mount Fuji beneath a crescent moon and stars',
    name: 'Fuji',
  },
  sao: {
    src: `${base}/sao.png`,
    alt: 'The Merlion spouting a spray of star-like droplets',
    name: 'Merlion',
  },
}
