export type NoteTocSection = {
  id: string
  number: string
  title: string
  subs: Array<{ id: string; title: string }>
}

export const cosmologyToc: NoteTocSection[] = [
  {
    id: 'sec:intro',
    number: 'Section 0',
    title: 'How to use this note (read once)',
    subs: [
      { id: 'what-cosmology-looks-like', title: 'What cosmology looks like in an olympiad' },
      { id: 'coaching-rules', title: 'The coaching rules for this chapter' },
      { id: 'reference-cosmology', title: 'Reference cosmology used throughout' },
    ],
  },
  {
    id: 'sec:expansion',
    number: 'Section 1',
    title: 'The expanding universe: what we actually observe',
    subs: [
      { id: 'cosmological-principle', title: 'The cosmological principle' },
      { id: 'redshift-types', title: 'Redshift: three different things people confuse' },
      { id: 'hubbles-law', title: 'Hubble’s law' },
      { id: 'distance-ladder', title: 'The distance ladder (an exam favourite)' },
      { id: 'olbers-paradox', title: 'Olbers’ paradox in two lines' },
    ],
  },
  {
    id: 'sec:geometry',
    number: 'Section 2',
    title: 'Geometry and kinematics of the expanding universe',
    subs: [
      { id: 'scale-factor-comoving', title: 'Scale factor, comoving coordinates, Hubble parameter' },
      { id: 'robertson-walker', title: 'The Robertson–Walker metric' },
      { id: 'horizons', title: 'Horizons — three different “edges”, constantly confused' },
      { id: 'redshift-clock-ruler', title: 'Redshift as a clock and as a ruler' },
    ],
  },
  {
    id: 'sec:friedmann',
    number: 'Section 3',
    title: 'Dynamics: the Friedmann equations',
    subs: [
      { id: 'newtonian-derivation', title: 'Newtonian derivation (the one to do in an exam)' },
      { id: 'fluid-acceleration', title: 'Fluid and acceleration equations' },
      { id: 'critical-density', title: 'Critical density and density parameters' },
      { id: 'closed-form-solutions', title: 'Closed-form solutions you must know' },
      { id: 'deceleration-parameter', title: 'Deceleration parameter and transition redshifts' },
      { id: 'curvature-flatness', title: 'Curvature, flatness and the geometry of the universe' },
    ],
  },
  {
    id: 'sec:distances',
    number: 'Section 4',
    title: 'Distances and observables',
    subs: [
      { id: 'four-distances', title: 'Four distances, one geometry' },
      { id: 'distance-table', title: 'Table you can sanity-check with' },
      { id: 'low-z-expansion', title: 'Low-redshift expansion (a very practical exam formula)' },
      { id: 'standard-candles', title: 'Standard candles: supernovae and the discovery of dark energy' },
      { id: 'surface-brightness', title: 'Surface brightness dimming and time dilation' },
    ],
  },
  {
    id: 'sec:thermal',
    number: 'Section 5',
    title: 'Thermal history of the universe',
    subs: [
      { id: 'central-scaling-law', title: 'The central scaling law' },
      { id: 'thermal-timeline', title: 'Timeline (to scale in log-time)' },
      { id: 'neutrino-decoupling', title: 'Neutrino decoupling and the electron–positron annihilation' },
      { id: 'bbn', title: 'Big Bang nucleosynthesis (BBN)' },
      { id: 'recombination-saha', title: 'Recombination and the Saha equation' },
    ],
  },
  {
    id: 'sec:cmb',
    number: 'Section 6',
    title: 'The cosmic microwave background',
    subs: [
      { id: 'cmb-discovery', title: 'Discovery and the blackbody spectrum' },
      { id: 'cmb-dipole', title: 'The dipole: our motion' },
      { id: 'acoustic-peaks', title: 'Temperature anisotropies and the acoustic peaks' },
      { id: 'reionisation', title: 'Reionisation and secondary effects' },
    ],
  },
  {
    id: 'sec:darkmatter',
    number: 'Section 7',
    title: 'Dark matter',
    subs: [
      { id: 'dm-evidence', title: 'Six independent lines of evidence' },
      { id: 'dm-what', title: 'What is dark matter? (And what it is not)' },
      { id: 'lensing', title: 'Gravitational lensing: the Einstein radius' },
    ],
  },
  {
    id: 'sec:darkenergy',
    number: 'Section 8',
    title: 'Dark energy and the fate of the universe',
    subs: [
      { id: 'de-what-we-know', title: 'What we know' },
      { id: 'de-vacuum', title: 'The energy density of the vacuum and the “worst prediction in physics”' },
      { id: 'de-coincidence', title: 'The coincidence problem' },
      { id: 'de-future', title: 'Future evolution in ΛCDM' },
    ],
  },
  {
    id: 'sec:inflation',
    number: 'Section 9',
    title: 'Inflation and the initial conditions',
    subs: [
      { id: 'inflation-puzzles', title: 'Three puzzles of the hot big bang' },
      { id: 'inflation-predictions', title: 'Predictions that have been tested' },
    ],
  },
  {
    id: 'sec:structure',
    number: 'Section 10',
    title: 'Growth of structure',
    subs: [
      { id: 'jeans', title: 'The Jeans criterion' },
      { id: 'linear-growth', title: 'Linear growth' },
    ],
  },
  {
    id: 'sec:inventory',
    number: 'Section 11',
    title: 'The cosmic inventory in one table',
    subs: [],
  },
  {
    id: 'sec:playbook',
    number: 'Section 12',
    title: 'Problem-solving playbook (coach’s checklist)',
    subs: [
      { id: 'playbook-setup', title: 'Setup protocol' },
      { id: 'playbook-mental', title: 'Mental numbers that save minutes' },
      { id: 'playbook-errors', title: 'Eight common errors (from marking real scripts)' },
    ],
  },
  {
    id: 'sec:practice',
    number: 'Section 13',
    title: 'Practice problems',
    subs: [],
  },
  {
    id: 'sec:constants',
    number: 'Appendix A',
    title: 'Constants and conversion factors',
    subs: [],
  },
  {
    id: 'sec:formulas',
    number: 'Appendix B',
    title: 'Master formula sheet',
    subs: [],
  },
  {
    id: 'sec:refs',
    number: 'References',
    title: 'References and further study',
    subs: [{ id: 'textbooks', title: 'Recommended textbooks' }],
  },
]
