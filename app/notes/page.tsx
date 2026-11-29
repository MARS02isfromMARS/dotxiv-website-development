import type { Metadata } from 'next'
import { NotesLibrary } from '@/components/notes-library'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Astronomy Olympiad & IOAA Study Guide',
  description: 'A clear, diagram-led Astronomy Olympiad curriculum covering positional astronomy, observation, photometry, celestial mechanics, the Solar System, stars, galaxies, and cosmology—with explicit preparation for theory, data analysis, and observation.',
  alternates: { canonical: '/notes' },
}

const syllabus = [
  {
    title: 'Positional Astronomy', slug: 'positional-astronomy', number: '01',
    description: 'Map directions in the sky and predict what an observer can see.',
    coverage: 'Celestial sphere, angular measure, equatorial and horizon coordinates, hour angle, sidereal time, rise and set, circumpolar stars, precession, and atmospheric refraction.',
    principles: 'Start with a labeled observer-centred diagram. Track latitude, declination, local sidereal time, and coordinate conventions before calculating altitude, azimuth, transit, or visibility.',
    books: [
      'Fundamental Astronomy, Karttunen et al.: use the sections on spherical astronomy, time, coordinate systems, and the Solar System.',
      'Smart & Green, Textbook on Spherical Astronomy: a deeper reference for spherical coordinates, time systems, and positional calculations.',
      'Practice with a planisphere or printed star chart as well as a planetarium simulator; learn to orient the map to the actual horizon.',
    ],
    tools: 'Stellarium for coordinates, rise/set times, and sky orientation; a planisphere for manual practice; a basic scientific calculator for angle, time, and trigonometry conversions.',
    skills: ['Theory', 'Observation', 'Data analysis'],
  },
  {
    title: 'Practical & Observational Astronomy', slug: 'observational-astronomy', number: '02',
    description: 'Turn a sky chart, instrument, or image into a careful observation.',
    coverage: 'Naked-eye sky recognition, star charts, telescope types and mounts, pointing, angular measurement, parallax, observing plans, detector basics, image calibration, noise, and uncertainty.',
    principles: 'An observation is a measurement with a location, time, instrument, method, and uncertainty. Practice reading a chart and explaining how each instrument or observing condition changes the result.',
    books: [
      'Fundamental Astronomy, Karttunen et al.: use the sections on observations, instruments, spherical astronomy, and photometry.',
      'Star Maps 101 / Star Charts 101 by Fahim Rajit Hossain Shwadhin: practice the chapters on coordinate systems, constellation identification, and sky navigation.',
      'Keep a real observing log: date and time, location, sky conditions, instrument, target, method, and estimated uncertainty.',
    ],
    tools: 'Stellarium or a planisphere for sky maps; binoculars or a supervised telescope for field practice; Aladin Sky Atlas for comparing survey images and catalogues.',
    skills: ['Observation', 'Data analysis', 'Theory'],
  },
  {
    title: 'Photometry & Instrumentation', slug: 'photometry-instrumentation', number: '03',
    description: 'Measure brightness and understand the instrument behind the number.',
    coverage: 'Flux and luminosity, apparent and absolute magnitude, colour indices, filters, blackbody spectra, telescope aperture, angular resolution, detectors, photon statistics, calibration, and signal-to-noise.',
    principles: 'Keep source physics separate from instrument response. State the bandpass, compare like with like, use logarithms carefully, and carry units and uncertainties through each calculation.',
    books: [
      'Fundamental Astronomy, Karttunen et al.: sections on radiation, photometry, magnitudes, detectors, and telescopes.',
      'Henden & Kaitchuck, Astronomical Photometry: a focused reference on measurement systems and stellar photometry.',
      'Carroll & Ostlie, An Introduction to Modern Astrophysics: use the sections on radiation, matter, and astronomical observing tools.',
    ],
    tools: 'A scientific calculator for logarithms and ratios; published light curves and spectra for graph practice; telescope specifications to compare light gathering and ideal resolution.',
    skills: ['Theory', 'Data analysis', 'Observation'],
  },
  {
    title: 'Celestial Mechanics', slug: 'celestial-mechanics', number: '04',
    description: 'Explain orbital shape, speed, energy, and motion under gravity.',
    coverage: 'Kepler’s laws, conic sections, orbital elements, two-body motion, barycentres, bound and unbound orbits, perturbations, tides, and introductory transfer orbits.',
    principles: 'Draw the orbit and identify the focus before substituting values. Choose a conserved quantity, state whether the two-body approximation applies, and check units and limiting cases.',
    books: [
      'Fundamental Astronomy, Karttunen et al.: sections on celestial mechanics and the Solar System.',
      'Bate, Mueller & White, Fundamentals of Astrodynamics: a worked mathematical treatment of orbits and transfers.',
      'Carroll & Ostlie, An Introduction to Modern Astrophysics: mechanics and Solar System dynamics sections for physical context.',
    ],
    tools: 'A scientific calculator for powers, roots, and unit conversion; orbital diagrams; Universe Sandbox or NASA Eyes for visualizing how changing one orbital element changes a trajectory.',
    skills: ['Theory', 'Data analysis'],
  },
  {
    title: 'Solar System Astronomy', slug: 'solar-system-astronomy', number: '05',
    description: 'Connect seasons, phases, eclipses, and planetary motion to geometry.',
    coverage: 'Solar System scale, planetary orbits, seasons, lunar phases, eclipses, nodes, synodic periods, apparent retrograde motion, asteroids, comets, and meteor showers.',
    principles: 'Draw the Sun–Earth–Moon or Earth–planet geometry from the observer’s point of view. Separate a body’s sidereal orbit from the repeating alignment seen from Earth.',
    books: [
      'Fundamental Astronomy, Karttunen et al.: sections on the Solar System, the Sun, planets, and small bodies.',
      'Carroll & Ostlie, An Introduction to Modern Astrophysics: use the Solar System chapters for comparative planetary and orbital context.',
      'NASA Solar System Exploration: use mission and object pages to connect textbook models with observed worlds and spacecraft data.',
    ],
    tools: 'Stellarium for planetary visibility and phases; NASA Eyes or a planetarium simulator for orbital viewpoints; a desk lamp and small spheres for a physical Moon-phase model.',
    skills: ['Theory', 'Observation', 'Data analysis'],
  },
  {
    title: 'Stellar Astronomy', slug: 'stellar-astronomy', number: '06',
    description: 'Infer stellar temperature, size, mass, structure, and evolution from light.',
    coverage: 'Blackbody radiation, spectra and classification, luminosity, radius, the H–R diagram, stellar structure, hydrostatic balance, binaries, variable stars, stellar evolution, and compact remnants.',
    principles: 'Combine evidence rather than memorize labels: spectrum constrains temperature and composition, distance and flux constrain luminosity, and luminosity plus temperature constrain radius. Mass is the primary driver of stellar evolution.',
    books: [
      'Carroll & Ostlie, An Introduction to Modern Astrophysics: use the sections on radiation, stellar atmospheres, interiors, evolution, binaries, and compact remnants.',
      'Fundamental Astronomy, Karttunen et al.: sections on stellar spectra, masses, structure, evolution, and compact stars.',
      'Use an H–R diagram exercise set to practise reading axes, placing stars, and explaining evolutionary paths.',
    ],
    tools: 'UNL H–R Diagram Simulator for stellar tracks; Gaia Sky for distances and stellar populations; public spectra and light curves for classification and data interpretation.',
    skills: ['Theory', 'Data analysis'],
  },
  {
    title: 'Galactic Astronomy', slug: 'galactic-astronomy', number: '07',
    description: 'Study the Milky Way and galaxies as systems of stars, gas, dust, and dark matter.',
    coverage: 'Interstellar medium, star clusters, Milky Way structure, stellar populations, galaxy types, rotation curves, dark matter evidence, active galaxies, and gravitational lensing.',
    principles: 'Ask what each wavelength traces, then connect measured motion or deflection of light to the gravitational mass that is not always visible. Separate direct observation from model-dependent inference.',
    books: [
      'Fundamental Astronomy, Karttunen et al.: sections on the interstellar medium, the Milky Way, and galaxies.',
      'Carroll & Ostlie, An Introduction to Modern Astrophysics: sections on the Milky Way, normal galaxies, active galaxies, and structure formation.',
      'Use galaxy images, rotation-curve plots, and lensing diagrams as data sources; practise describing evidence and uncertainty.',
    ],
    tools: 'Gaia Sky for Milky Way structure; Aladin Sky Atlas for survey images and catalogues; WorldWide Telescope for guided galaxy and cluster exploration.',
    skills: ['Theory', 'Data analysis'],
  },
  {
    title: 'Cosmology', slug: 'cosmology', number: '08',
    description: 'Use observations to reason about expansion, cosmic history, and structure.',
    coverage: 'Redshift, Hubble expansion, distance measures, cosmic microwave background, universe geometry, matter and energy contents, expansion history, and large-scale structure.',
    principles: 'Distinguish redshift from distance, observable evidence from cosmological assumptions, and a model’s prediction from a direct measurement. Track units and assumptions when using an expansion relation.',
    books: [
      'Fundamental Astronomy, Karttunen et al.: the sections on galaxies and cosmology.',
      'Carroll & Ostlie, An Introduction to Modern Astrophysics: the chapters on cosmology, the early universe, and structure formation.',
      'Use published expansion and supernova plots to practise reading axes, uncertainties, and the limits of an inference.',
    ],
    tools: 'Universe Sandbox and Mitaka for conceptual expansion and structure; published Hubble diagrams and cosmic microwave background plots for data-analysis practice.',
    skills: ['Theory', 'Data analysis'],
  },
]

export default function NotesPage() {
  return (
    <>
      <SiteHeader />
      <NotesLibrary syllabus={syllabus} />
    </>
  )
}
