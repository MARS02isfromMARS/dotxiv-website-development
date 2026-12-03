'use client'

import { useState } from 'react'

export function HRVisualizer() {
  const [temperature, setTemperature] = useState(5800)
  const [radius, setRadius] = useState(1)
  const luminosity = radius ** 2 * (temperature / 5772) ** 4
  const x = (Math.log10(10000) - Math.log10(temperature)) / (Math.log10(10000) - Math.log10(3000)) * 100
  const y = (4 - Math.log10(luminosity)) / 8 * 100

  return <div className="extra-lab">
    <div className="visualizer-controls">
      <label className="visualizer-control"><span className="visualizer-control__label">Effective temperature <output>{temperature.toLocaleString()} K</output></span><input aria-label="H–R effective temperature" type="range" min="3000" max="10000" step="100" value={temperature} onChange={(event) => setTemperature(Number(event.target.value))} /></label>
      <label className="visualizer-control"><span className="visualizer-control__label">Radius <output>{radius.toFixed(1)} solar radii</output></span><input aria-label="Stellar radius" type="range" min="0.1" max="10" step="0.1" value={radius} onChange={(event) => setRadius(Number(event.target.value))} /></label>
    </div>
    <p className="extra-lab__axis">Luminosity increases ↑ · logarithmic scale</p>
    <div className="hr-plot" role="img" aria-label={`H–R diagram: temperature ${temperature} kelvin, radius ${radius.toFixed(1)} solar radii, luminosity ${luminosity.toPrecision(3)} solar luminosities`}><span className="hr-plot__region hr-plot__region--giants">Luminous giants</span><span className="hr-plot__region hr-plot__region--dwarfs">Faint compact stars</span><span className="hr-plot__point" style={{ left: `${x}%`, top: `${y}%` }} /></div>
    <div className="extra-lab__axis-row"><span>10,000 K · hotter</span><span>cooler · 3,000 K</span></div>
    <div className="visualizer-readout"><div><span>Model luminosity</span><strong>{luminosity.toPrecision(3)} L☉</strong></div><div><span>Model radius</span><strong>{radius.toFixed(1)} R☉</strong></div></div>
    <p className="visualizer-note">Calculated from L/L☉ = (R/R☉)²(T/5772 K)⁴. The position is a model, not an evolutionary track or a classification; the axes are logarithmic.</p>
  </div>
}

export function ExpansionVisualizer() {
  const [scale, setScale] = useState(0.5)
  const redshift = 1 / scale - 1
  return <div className="extra-lab">
    <div className="visualizer-controls"><label className="visualizer-control"><span className="visualizer-control__label">Scale factor at emission <output>{scale.toFixed(2)}</output></span><input aria-label="Scale factor at emission" type="range" min="0.2" max="1" step="0.01" value={scale} onChange={(event) => setScale(Number(event.target.value))} /></label></div>
    <div className="expansion-model" role="img" aria-label={`Schematic comoving galaxy separations at scale factor ${scale.toFixed(2)}. The galaxy spacing grows proportionally to scale factor.`}><span className="expansion-model__galaxy" /><span className="expansion-model__gap" style={{ width: `${scale * 32}%` }} /><span className="expansion-model__galaxy" /><span className="expansion-model__gap" style={{ width: `${scale * 32}%` }} /><span className="expansion-model__galaxy" /></div>
    <div className="visualizer-readout"><div><span>Scale factor at emission</span><strong>a = {scale.toFixed(2)}</strong></div><div><span>Cosmological redshift</span><strong>z = {redshift.toFixed(2)}</strong></div><div><span>500 nm line observed today</span><strong>{Math.round(500 / scale)} nm</strong></div></div>
    <p className="visualizer-note">For a₀ = 1, 1 + z = 1/a. The equally spaced markers are ideal comoving galaxies, not bound systems; the slider changes scale factor, not time or an expansion-rate model.</p>
  </div>
}
