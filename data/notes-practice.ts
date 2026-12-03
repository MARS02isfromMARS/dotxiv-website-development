export type StudyStep = { text: string; latex: string }
export type StudyProblem = { level: 'Foundation' | 'Advanced' | 'Olympiad'; title: string; question: string; steps: StudyStep[]; conclusion: string }
export type StudyExercises = { prerequisites: string[]; derivation: { title: string; introduction: string; steps: StudyStep[]; limitation: string }; problems: StudyProblem[] }

export const studyExercises: Record<string, StudyExercises> = {
  'stellar-astronomy': {
    prerequisites: ['Powers and ratios', 'Blackbody temperature', 'Luminosity and stellar radius'],
    derivation: {
      title: 'From surface flux to stellar luminosity',
      introduction: 'Model the star as a sphere with a uniform effective temperature. Its total luminosity is surface area multiplied by the radiative flux per unit area.',
      steps: [
        { text: 'The Stefan–Boltzmann law gives the emitted flux from each unit area.', latex: 'F = \\sigma T_{\\mathrm{eff}}^4' },
        { text: 'A sphere of radius R has surface area A; multiplying flux by area gives the total power.', latex: 'A=4\\pi R^2,\\qquad L = AF = 4\\pi R^2\\sigma T_{\\mathrm{eff}}^4' },
        { text: 'Divide by the same expression for the Sun. The common constants cancel.', latex: '\\frac{L}{L_\\odot}=\\left(\\frac{R}{R_\\odot}\\right)^2\\left(\\frac{T_{\\mathrm{eff}}}{T_\\odot}\\right)^4' },
        { text: 'Rearrange the ratio to infer a radius from luminosity and temperature.', latex: '\\frac{R}{R_\\odot}=\\sqrt{\\frac{L}{L_\\odot}}\\left(\\frac{T_\\odot}{T_{\\mathrm{eff}}}\\right)^2' },
      ],
      limitation: 'Use bolometric luminosity and effective temperature; a brightness measured in a single filter is not the total luminosity.',
    },
    problems: [
      { level: 'Foundation', title: 'Compare two stellar radii', question: 'Two stars have the same effective temperature. Star A has twice the radius of star B. What is their luminosity ratio?', steps: [
        { text: 'Start with the ratio of the Stefan–Boltzmann luminosities.', latex: '\\frac{L_A}{L_B}=\\left(\\frac{R_A}{R_B}\\right)^2\\left(\\frac{T_A}{T_B}\\right)^4' },
        { text: 'The temperatures are equal, so their ratio is one.', latex: '\\frac{L_A}{L_B}=2^2\\times 1^4=4' },
      ], conclusion: 'Star A is four times as luminous. This compares intrinsic luminosity, not apparent brightness.' },
      { level: 'Advanced', title: 'Infer a stellar radius', question: 'A star has luminosity 16 times the Sun’s and twice the Sun’s effective temperature. Find its radius in solar units.', steps: [
        { text: 'Use the luminosity ratio and solve for the radius.', latex: '\\frac{R}{R_\\odot}=\\sqrt{\\frac{L}{L_\\odot}}\\left(\\frac{T_\\odot}{T}\\right)^2' },
        { text: 'Substitute the two dimensionless ratios.', latex: '\\frac{R}{R_\\odot}=\\sqrt{16}\\left(\\frac{1}{2}\\right)^2=1' },
      ], conclusion: 'The radius equals one solar radius. The higher luminosity comes entirely from the higher temperature in this model.' },
      { level: 'Olympiad', title: 'Brightness, distance and temperature together', question: 'Star A and the Sun have the same observed bolometric flux. A is 4 times farther away and has twice the Sun’s effective temperature. Compare their radii, neglecting extinction.', steps: [
        { text: 'For isotropic emission, equal observed fluxes imply luminosities proportional to squared distances.', latex: 'F=\\frac{L}{4\\pi d^2},\\qquad \\frac{L_A}{L_\\odot}=\\left(\\frac{d_A}{d_\\odot}\\right)^2=16' },
        { text: 'Use the luminosity–radius–temperature relation with the inferred luminosity ratio.', latex: '\\frac{R_A}{R_\\odot}=\\sqrt{16}\\left(\\frac{1}{2}\\right)^2=1' },
      ], conclusion: 'Star A has the same radius as the Sun. The conclusion assumes bolometric flux, isotropic emission and negligible extinction.' },
    ],
  },
}
