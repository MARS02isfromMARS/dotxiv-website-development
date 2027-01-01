'use client'

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const C = {
  violet: '#9c7cff',
  gold: '#c5a987',
  green: '#80bca0',
  blue: '#65849a',
  red: '#d88c9c',
  paper: '#f3f0ea',
  muted: '#a8a3ae',
  tick: '#8f8995',
  grid: 'rgba(168,163,174,0.14)',
  axis: '#302c36',
}

function pow10(exp: number) {
  return `10^${exp}`
}

function fmt(value: number) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return '—'
  const abs = Math.abs(value)
  if (abs !== 0 && (abs < 1e-3 || abs >= 1e5)) return value.toExponential(2)
  if (abs >= 100) return value.toFixed(0)
  if (abs >= 10) return value.toFixed(1)
  return value.toFixed(3)
}

const AXIS = { stroke: C.axis, tick: { fill: C.tick, fontSize: 11 } }
const TOOLTIP = {
  contentStyle: {
    background: '#100f13',
    border: '1px solid #262329',
    borderRadius: 2,
    color: C.paper,
    fontSize: 11,
  },
  labelStyle: { color: C.muted, fontSize: 10 },
  itemStyle: { color: C.paper, fontSize: 11, padding: 0 },
  cursor: { stroke: 'rgba(168,163,174,0.35)' },
}

function axisTitle(value: string, fontSize = 11) {
  return { value, fill: C.tick, fontSize }
}

function ChartFrame({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="cos-chart" role="img" aria-label={label}>
      <ResponsiveContainer width="100%" height={320}>
        {children as React.ReactElement}
      </ResponsiveContainer>
    </div>
  )
}

/* Figure 1 — densities of the three components versus scale factor (log–log) */
const densityRows = Array.from({ length: 57 }, (_, k) => {
  const a = 10 ** (-6 + (7 * k) / 56)
  const radiation = 9.2e-5 * a ** -4
  const matter = 0.315 * a ** -3
  return {
    a,
    radiation: radiation >= 1e-4 && radiation <= 1e20 ? radiation : null,
    matter: matter >= 1e-4 && matter <= 1e20 ? matter : null,
    lambda: 0.685,
  }
})

export function DensityChart() {
  return (
    <ChartFrame label="Densities of radiation, matter and the cosmological constant versus scale factor on log–log axes">
      <LineChart data={densityRows} margin={{ top: 12, right: 20, bottom: 30, left: 4 }}>
        <CartesianGrid stroke={C.grid} />
        <XAxis
          dataKey="a"
          type="number"
          scale="log"
          domain={[1e-6, 10]}
          ticks={[1e-6, 1e-4, 1e-2, 1, 10]}
          tickFormatter={(value: number) => pow10(Math.round(Math.log10(value)))}
          {...AXIS}
          label={{ ...axisTitle('scale factor a = 1/(1+z)'), position: 'insideBottom', offset: -14 }}
        />
        <YAxis
          type="number"
          scale="log"
          domain={[1e-4, 1e20]}
          ticks={[1e-4, 1e-2, 1, 1e4, 1e8, 1e12, 1e16, 1e20]}
          tickFormatter={(value: number) => pow10(Math.round(Math.log10(value)))}
          {...AXIS}
          width={62}
          label={{ ...axisTitle('ρ_i / ρ_c,0'), angle: -90, position: 'insideLeft', offset: 12 }}
        />
        <Tooltip {...TOOLTIP} formatter={(value) => fmt(Number(value))} labelFormatter={(value) => `a = ${Number(value).toExponential(3)}`} />
        <Legend verticalAlign="top" align="right" height={28} wrapperStyle={{ fontSize: 10, color: C.muted }} />
        <ReferenceLine
          x={2.9e-4}
          stroke="#6d6777"
          strokeDasharray="5 4"
          label={{ value: 'a_eq ≈ 2.9×10^-4 (z ≈ 3400)', angle: -90, position: 'insideTopRight', fill: C.tick, fontSize: 10 }}
        />
        <ReferenceLine
          x={0.772}
          stroke="#6d6777"
          strokeDasharray="5 4"
          label={{ value: 'a_mΛ = 0.77 (z ≈ 0.3)', angle: -90, position: 'insideTopRight', fill: C.tick, fontSize: 10 }}
        />
        <Line type="monotone" dataKey="radiation" name="radiation ∝ a^-4" stroke={C.red} strokeWidth={2} dot={false} connectNulls={false} />
        <Line type="monotone" dataKey="matter" name="matter ∝ a^-3" stroke={C.blue} strokeWidth={2} dot={false} connectNulls={false} />
        <Line type="monotone" dataKey="lambda" name="Λ (constant)" stroke={C.green} strokeWidth={2} dot={false} />
      </LineChart>
    </ChartFrame>
  )
}

/* Figure 2 — scale factor versus cosmic time */
const planckCurve: Array<[number, number]> = [
  [0, 0],
  [0.543, 0.1],
  [1.534, 0.2],
  [2.801, 0.3],
  [4.26, 0.4],
  [5.841, 0.5],
  [7.481, 0.6],
  [9.128, 0.7],
  [10.744, 0.8],
  [12.302, 0.9],
  [13.791, 1.0],
  [16.539, 1.2],
  [20.12, 1.5],
  [24.948, 2.0],
  [31.94, 3.0],
]
const planckData = planckCurve.map(([t, a]) => ({ t, planck: a }))
const timeGrid = Array.from({ length: 65 }, (_, k) => (32 * k) / 64)
const edsData = timeGrid.map((t) => ({ t, eds: (t / 9.671) ** 0.66667 }))
const emptyData = timeGrid.map((t) => ({ t, empty: t / 14.507 }))

export function ScaleFactorChart() {
  return (
    <ChartFrame label="Scale factor versus cosmic time for Planck 2018 Lambda-CDM, the matter-only Einstein–de Sitter model and an empty coasting universe">
      <LineChart margin={{ top: 12, right: 24, bottom: 30, left: 4 }}>
        <CartesianGrid stroke={C.grid} />
        <XAxis
          dataKey="t"
          type="number"
          domain={[0, 32]}
          ticks={[0, 4, 8, 12, 16, 20, 24, 28, 32]}
          {...AXIS}
          label={{ ...axisTitle('cosmic time t (Gyr)'), position: 'insideBottom', offset: -14 }}
        />
        <YAxis
          type="number"
          domain={[0, 3.2]}
          ticks={[0, 0.5, 1, 1.5, 2, 2.5, 3]}
          {...AXIS}
          width={42}
          label={{ ...axisTitle('scale factor a'), angle: -90, position: 'insideLeft', offset: 4 }}
        />
        <Tooltip {...TOOLTIP} formatter={(value) => fmt(Number(value))} labelFormatter={(value) => `t = ${fmt(Number(value))} Gyr`} />
        <Legend verticalAlign="top" align="left" height={28} wrapperStyle={{ fontSize: 10, color: C.muted }} />
        <Line data={edsData} dataKey="eds" type="monotone" name="matter only (EdS), t0 = 9.7 Gyr" stroke={C.red} strokeWidth={2} strokeDasharray="6 4" dot={false} />
        <Line data={emptyData} dataKey="empty" type="linear" name="empty (coasting), a = t/t_H" stroke={C.paper} strokeWidth={1.5} strokeDasharray="1.5 4" dot={false} />
        <Line data={planckData} dataKey="planck" type="monotone" name="Planck 2018 ΛCDM" stroke={C.violet} strokeWidth={2.4} dot={false} />
        <ReferenceDot
          x={13.791}
          y={1.0}
          r={4}
          fill={C.gold}
          stroke="#100f13"
          strokeWidth={1}
          label={{ value: 'today', position: 'left', offset: 8, fill: C.tick, fontSize: 10 }}
        />
      </LineChart>
    </ChartFrame>
  )
}

/* Figure 3 — comoving and angular-diameter distances versus redshift */
const distanceData = [
  { z: 0, dc: 0, da: 0 },
  { z: 0.1, dc: 0.434, da: 0.395 },
  { z: 0.3, dc: 1.236, da: 0.951 },
  { z: 0.5, dc: 1.951, da: 1.301 },
  { z: 1, dc: 3.401, da: 1.7 },
  { z: 2, dc: 5.311, da: 1.77 },
  { z: 3, dc: 6.505, da: 1.626 },
  { z: 5, dc: 7.944, da: 1.324 },
  { z: 7.7, dc: 9.036, da: 1.039 },
  { z: 10, dc: 9.629, da: 0.875 },
]

export function DistanceChart() {
  return (
    <ChartFrame label="Comoving and angular-diameter distances against redshift, with the Hubble distance marked">
      <LineChart data={distanceData} margin={{ top: 12, right: 24, bottom: 30, left: 4 }}>
        <CartesianGrid stroke={C.grid} />
        <XAxis
          dataKey="z"
          type="number"
          domain={[0, 10]}
          ticks={[0, 2, 4, 6, 8, 10]}
          {...AXIS}
          label={{ ...axisTitle('redshift z'), position: 'insideBottom', offset: -14 }}
        />
        <YAxis
          type="number"
          domain={[0, 10.5]}
          ticks={[0, 2, 4, 6, 8, 10]}
          {...AXIS}
          width={42}
          label={{ ...axisTitle('distance (Gpc)'), angle: -90, position: 'insideLeft', offset: 4 }}
        />
        <Tooltip {...TOOLTIP} formatter={(value) => `${fmt(Number(value))} Gpc`} labelFormatter={(value) => `z = ${value}`} />
        <Legend verticalAlign="bottom" align="center" height={28} wrapperStyle={{ fontSize: 10, color: C.muted }} />
        <ReferenceLine
          y={4.448}
          stroke="#6d6777"
          strokeDasharray="5 4"
          label={{ value: 'c/H0 = 4.45 Gpc', position: 'insideTopRight', fill: C.tick, fontSize: 10 }}
        />
        <Line type="monotone" dataKey="dc" name="comoving D_C" stroke={C.blue} strokeWidth={2.4} dot={false} />
        <Line type="monotone" dataKey="da" name="angular-diameter D_A" stroke={C.red} strokeWidth={2.4} dot={false} />
      </LineChart>
    </ChartFrame>
  )
}

/* Figure 4 — model Hubble-diagram residuals */
const lcdmResiduals = [
  { z: 0, v: 0 },
  { z: 0.1, v: 0.05 },
  { z: 0.25, v: 0.09 },
  { z: 0.5, v: 0.11 },
  { z: 0.75, v: 0.09 },
  { z: 1.0, v: 0.04 },
  { z: 1.5, v: -0.09 },
]
const edsResiduals = [
  { z: 0, v: 0 },
  { z: 0.1, v: -0.05 },
  { z: 0.25, v: -0.14 },
  { z: 0.5, v: -0.28 },
  { z: 0.75, v: -0.41 },
  { z: 1.0, v: -0.54 },
  { z: 1.5, v: -0.77 },
]
const emptyResiduals = [
  { z: 0, v: 0 },
  { z: 1.5, v: 0 },
]

export function HubbleResidualChart() {
  return (
    <ChartFrame label="Model Hubble-diagram residuals relative to an empty universe for Lambda-CDM, matter-only EdS and an empty universe">
      <LineChart margin={{ top: 12, right: 24, bottom: 30, left: 4 }}>
        <CartesianGrid stroke={C.grid} />
        <XAxis
          dataKey="z"
          type="number"
          domain={[0, 1.5]}
          ticks={[0, 0.25, 0.5, 0.75, 1, 1.25, 1.5]}
          {...AXIS}
          label={{ ...axisTitle('redshift z'), position: 'insideBottom', offset: -14 }}
        />
        <YAxis
          type="number"
          domain={[-0.9, 0.3]}
          ticks={[-0.8, -0.6, -0.4, -0.2, 0, 0.2]}
          {...AXIS}
          width={48}
          label={{ ...axisTitle('μ(model) − μ(empty) (mag)'), angle: -90, position: 'insideLeft', offset: 6 }}
        />
        <Tooltip {...TOOLTIP} formatter={(value) => `${Number(value).toFixed(2)} mag`} labelFormatter={(value) => `z = ${value}`} />
        <Legend verticalAlign="bottom" align="center" height={30} wrapperStyle={{ fontSize: 10, color: C.muted }} />
        <Line data={lcdmResiduals} dataKey="v" type="monotone" name="ΛCDM (Ωm = 0.315, ΩΛ = 0.685)" stroke={C.blue} strokeWidth={2.2} dot={false} />
        <Line data={edsResiduals} dataKey="v" type="monotone" name="matter-only (EdS)" stroke={C.red} strokeWidth={2.2} dot={false} />
        <Line data={emptyResiduals} dataKey="v" type="linear" name="empty universe" stroke={C.paper} strokeWidth={1.5} strokeDasharray="1.5 4" dot={false} />
      </LineChart>
    </ChartFrame>
  )
}

/* Figure 5 — the cosmic timeline (hand-drawn SVG, following the TikZ source) */
const timelineTicks = [-40, -30, -20, -10, 0, 10]
const timelineBars = [
  { from: -36, to: -32, colour: '#c5a987' },
  { from: -32, to: 12.2, colour: C.red },
  { from: 12.2, to: 17.51, colour: C.blue },
  { from: 17.51, to: 18, colour: C.green },
]
const timelineEvents = [
  { lg: -43, text: '5×10^{-44} s: Planck time, quantum gravity' },
  { lg: -34, text: '~10^{-36}–10^{-32} s: inflation (scale model-dependent)' },
  { lg: -11, text: '~10^{-11} s: electroweak crossover, kT ~ 160 GeV' },
  { lg: -4.9, text: '~10^{-5} s: QCD crossover, kT ~ 155 MeV' },
  { lg: 0, text: '~1 s: neutrino decoupling, kT ~ 1 MeV' },
  { lg: 1, text: '~10 s: e± annihilation' },
  { lg: 2.3, text: '~3 min: BBN, deuterium survives' },
  { lg: 12.2, text: '5×10^{4} yr: matter–radiation equality, z ≈ 3400' },
  { lg: 13.07, text: '3.7×10^{5} yr: CMB released, z ≈ 1090' },
  { lg: 15.75, text: '0.18 Gyr: first stars, z ~ 20' },
  { lg: 16.31, text: '0.65 Gyr: reionisation midpoint, z ≈ 7.7' },
  { lg: 17.51, text: '10 Gyr: Λ overtakes matter, z ≈ 0.3' },
  { lg: 17.64, text: '13.8 Gyr: today' },
]

/* SVG text with ^{…} rendered as true superscript tspans (unicode superscripts are missing from the SVG font stack). */
function SvgLabel({
  text,
  fontSize,
  ...rest
}: { text: string; fontSize: number } & Omit<React.SVGProps<SVGTextElement>, 'children' | 'fontSize'>) {
  const lift = fontSize * 0.36
  const nodes: React.ReactNode[] = []
  const pattern = /\^\{([^}]*)\}/g
  let last = 0
  let index = 0
  let lifted = false
  let match: RegExpExecArray | null
  while ((match = pattern.exec(text)) !== null) {
    const before = text.slice(last, match.index)
    if (before) {
      nodes.push(
        <tspan key={index++} dy={lifted ? lift : 0}>
          {before}
        </tspan>,
      )
      lifted = false
    }
    nodes.push(
      <tspan key={index++} dy={-lift} fontSize={fontSize * 0.72}>
        {match[1]}
      </tspan>,
    )
    lifted = true
    last = match.index + match[0].length
  }
  const tail = text.slice(last)
  if (tail) {
    nodes.push(
      <tspan key={index++} dy={lifted ? lift : 0}>
        {tail}
      </tspan>,
    )
  }
  return (
    <text fontSize={fontSize} {...rest}>
      {nodes}
    </text>
  )
}

export function CosmicTimeline() {
  const y = (lg: number) => (lg + 43) * -0.108
  return (
    <div className="cos-timeline">
      <svg viewBox="-1.95 -7.05 13.3 7.3" role="img" aria-label="Cosmic history on a logarithmic time axis: inflation, radiation domination, matter domination and dark-energy domination with key events">
        <line x1={0} y1={0} x2={0} y2={y(18)} stroke={C.paper} strokeWidth={0.035} />
        {timelineTicks.map((lg) => (
          <g key={lg}>
            <line x1={0} y1={y(lg)} x2={0.1} y2={y(lg)} stroke={C.paper} strokeWidth={0.035} />
            <SvgLabel text={`10^{${lg}} s`} x={-0.4} y={y(lg)} textAnchor="end" dominantBaseline="middle" fontSize={0.2} fill={C.tick} />
          </g>
        ))}
        {timelineBars.map((bar) => {
          const top = y(bar.to)
          const bottom = y(bar.from)
          return <rect key={bar.from} x={-0.29} y={top} width={0.14} height={bottom - top} fill={bar.colour} />
        })}
        {timelineEvents.map((event, index) => {
          const labelY = -index * 0.52
          return (
            <g key={event.lg}>
              <line x1={0} y1={y(event.lg)} x2={1.5} y2={labelY} stroke="#6d6777" strokeWidth={0.015} />
              <circle cx={0} cy={y(event.lg)} r={0.055} fill={C.paper} />
              <SvgLabel text={event.text} x={1.5} y={labelY} dominantBaseline="middle" fontSize={0.235} fill={C.paper} />
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/* Figure 6 — the CMB blackbody spectrum */
const planckSpectrum = Array.from({ length: 221 }, (_, k) => {
  const nu = 1 + (599 * k) / 220
  return { nu, intensity: (1.4744e-3 * nu ** 3) / (Math.exp(0.017607 * nu) - 1) }
})

export function PlanckSpectrumChart() {
  return (
    <ChartFrame label="Intensity of the 2.7255 K blackbody versus frequency, peaking at 160 GHz and 384 MJy per steradian">
      <LineChart data={planckSpectrum} margin={{ top: 26, right: 24, bottom: 30, left: 4 }}>
        <CartesianGrid stroke={C.grid} />
        <XAxis
          dataKey="nu"
          type="number"
          domain={[0, 600]}
          ticks={[0, 100, 200, 300, 400, 500, 600]}
          {...AXIS}
          label={{ ...axisTitle('frequency ν (GHz)'), position: 'insideBottom', offset: -14 }}
        />
        <YAxis
          type="number"
          domain={[0, 420]}
          ticks={[0, 100, 200, 300, 400]}
          {...AXIS}
          width={42}
          label={{ ...axisTitle('I_ν (MJy sr^-1)'), angle: -90, position: 'insideLeft', offset: 4 }}
        />
        <Tooltip {...TOOLTIP} formatter={(value) => `${Number(value).toFixed(1)} MJy sr⁻¹`} labelFormatter={(value) => `${value} GHz`} />
        <ReferenceLine
          x={160}
          stroke="#6d6777"
          strokeDasharray="5 4"
          label={{ value: 'peak: 160 GHz, 384 MJy sr^-1', position: 'top', offset: 10, fill: C.tick, fontSize: 10 }}
        />
        <Line type="monotone" dataKey="intensity" name="Planck function, T = 2.7255 K" stroke={C.blue} strokeWidth={2.4} dot={false} />
      </LineChart>
    </ChartFrame>
  )
}

/* Figure 7 — the CMB temperature power spectrum (schematic) */
const cmbSpectrum = [
  [2, 900],
  [10, 1000],
  [30, 1000],
  [60, 1400],
  [100, 2100],
  [150, 3500],
  [190, 5000],
  [220, 5750],
  [250, 5100],
  [300, 3600],
  [350, 2300],
  [410, 1800],
  [470, 2200],
  [540, 2600],
  [600, 2400],
  [675, 1900],
  [750, 2300],
  [810, 2500],
  [880, 2300],
  [950, 1700],
  [1050, 1400],
  [1120, 1550],
  [1250, 1100],
  [1380, 950],
  [1500, 800],
].map(([ell, dl]) => ({ ell, dl }))

export function CmbSpectrumChart() {
  return (
    <div className="cos-chart-wrap">
      <p className="cos-chart-note">
        <strong>Schematic</strong> (peak positions from Planck [R1]; heights approximate to ~10%)
      </p>
      <ChartFrame label="Schematic CMB temperature power spectrum with peaks near multipoles 220, 540 and 810">
        <LineChart data={cmbSpectrum} margin={{ top: 16, right: 24, bottom: 30, left: 4 }}>
          <CartesianGrid stroke={C.grid} />
          <XAxis
            dataKey="ell"
            type="number"
            domain={[0, 1500]}
            ticks={[0, 250, 500, 750, 1000, 1250, 1500]}
            {...AXIS}
            label={{ ...axisTitle('multipole l'), position: 'insideBottom', offset: -14 }}
          />
          <YAxis
            type="number"
            domain={[0, 6500]}
            ticks={[0, 1500, 3000, 4500, 6000]}
            {...AXIS}
            width={48}
            label={{ ...axisTitle('D_l = l(l+1)C_l/2π (μK^2)', 10), angle: -90, position: 'insideLeft', offset: 8 }}
          />
          <Tooltip {...TOOLTIP} formatter={(value) => `${fmt(Number(value))} μK^2`} labelFormatter={(value) => `l = ${value}`} />
          <ReferenceLine x={220} stroke="#6d6777" strokeDasharray="5 4" label={{ value: 'l1 ≈ 220', position: 'insideTopLeft', fill: C.tick, fontSize: 10 }} />
          <ReferenceLine x={540} stroke="#6d6777" strokeDasharray="5 4" label={{ value: 'l2 ≈ 540', position: 'insideTopLeft', fill: C.tick, fontSize: 10 }} />
          <ReferenceLine x={810} stroke="#6d6777" strokeDasharray="5 4" label={{ value: 'l3 ≈ 810', position: 'insideTopLeft', fill: C.tick, fontSize: 10 }} />
          <Line type="monotone" dataKey="dl" name="D_l" stroke={C.blue} strokeWidth={2.4} dot={false} />
        </LineChart>
      </ChartFrame>
    </div>
  )
}

/* Figure 8 — illustrative rotation curve */
const rotationData = Array.from({ length: 61 }, (_, k) => {
  const r = 0.1 + (29.9 * k) / 60
  const x = r / 4
  const disc = 275 * x * (1 + x ** 2) ** -0.75
  const halo = (190 * (r / 6)) / Math.sqrt(1 + (r / 6) ** 2)
  return { r, disc, halo, total: Math.sqrt(disc ** 2 + halo ** 2) }
})

export function RotationCurveChart() {
  return (
    <ChartFrame label="Illustrative rotation curve: a Keplerian-falling disc plus an isothermal halo gives a flat total circular speed">
      <LineChart data={rotationData} margin={{ top: 12, right: 24, bottom: 30, left: 4 }}>
        <CartesianGrid stroke={C.grid} />
        <XAxis
          dataKey="r"
          type="number"
          domain={[0, 30]}
          ticks={[0, 5, 10, 15, 20, 25, 30]}
          {...AXIS}
          label={{ ...axisTitle('galactocentric radius r (kpc)'), position: 'insideBottom', offset: -14 }}
        />
        <YAxis
          type="number"
          domain={[0, 240]}
          ticks={[0, 50, 100, 150, 200]}
          {...AXIS}
          width={42}
          label={{ ...axisTitle('circular speed v_c (km s^-1)'), angle: -90, position: 'insideLeft', offset: 4 }}
        />
        <Tooltip {...TOOLTIP} formatter={(value) => `${Number(value).toFixed(1)} km s^-1`} labelFormatter={(value) => `r = ${Number(value).toFixed(1)} kpc`} />
        <Legend verticalAlign="bottom" align="center" height={46} wrapperStyle={{ fontSize: 10, color: C.muted }} />
        <Line type="monotone" dataKey="disc" name="visible disc only (declines ∝ r^-1/2)" stroke={C.red} strokeWidth={2} strokeDasharray="6 4" dot={false} />
        <Line type="monotone" dataKey="halo" name="dark halo (isothermal core)" stroke={C.green} strokeWidth={2} strokeDasharray="1.5 4" dot={false} />
        <Line type="monotone" dataKey="total" name="total (flat)" stroke={C.blue} strokeWidth={2.4} dot={false} />
      </LineChart>
    </ChartFrame>
  )
}
