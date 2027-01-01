import { Eq, P, Prose, Rich } from './note-rich-text'
import {
  CoachNote,
  KeyIdea,
  NoteList,
  NoteSection,
  NoteTable,
  SelfCheck,
  Sub,
  SubHead,
  WorkedProblem,
} from './note-ui'

export function CosmologyPartThree() {
  return (
    <>
      <NoteSection id="sec:structure" kicker="Section 10" title="Growth of structure">
        <Sub id="jeans" title="The Jeans criterion" />
        <Prose text={String.raw`A gas cloud collapses when gravity beats pressure: the \textbf{Jeans length} and mass are`} />
        <Eq>{String.raw`\lambda_J=c_s\sqrt{\frac{\pi}{G\rho}},\qquad M_J=\frac{4\pi}{3}\rho\Big(\frac{\lambda_J}{2}\Big)^3 .`}</Eq>
        <Prose
          text={String.raw`Just after recombination, baryons decouple from photons; $c_s$ drops from $c/\sqrt3$ to the thermal sound speed of neutral gas ($\sim6\kms$), reducing the baryonic Jeans mass from $\sim10^{16}\Msun$ to $\sim10^{5}$--$10^{6}\Msun$ (the scale of globular clusters and the first minihaloes).`}
        />

        <Sub id="linear-growth" title="Linear growth" />
        <Prose
          text={String.raw`In the matter era, small overdensities $\delta\equiv\delta\rho/\rho$ grow as $\delta\propto a=(1+z)^{-1}$; during radiation domination dark-matter $\delta$ grows only logarithmically (M\'esz\'aros effect) and during $\Lambda$ domination it saturates.
$\sigma_8=0.81$ is the present linear RMS fluctuation in spheres of radius $8h^{-1}\Mpc$. Dark matter haloes assemble \emph{hierarchically}: small first, then merging into larger structures, so the first stars form at $z\sim20$--$30$ in $\sim10^{6}\Msun$ haloes, galaxies at $z\sim10$ onward, clusters at $z\lesssim2$.`}
        />
        <KeyIdea title="Baryon acoustic oscillations as a ruler at low redshift">
          <Prose
            text={String.raw`The same sound horizon that sets the CMB peaks leaves a faint excess of galaxy pairs separated by the comoving drag-epoch sound horizon $r_{\rm drag}=147.1\Mpc$.
Measuring its angular size (transverse) and redshift width (radial) at several $z$ gives $D_M(z)$ and $H(z)$ directly (first detected: Eisenstein et al.\ 2005 [R2]; modern surveys: SDSS/BOSS/eBOSS, DESI).`}
          />
        </KeyIdea>
        <WorkedProblem
          number={11}
          title="Does the BAO ruler change in the universe?"
          statement={
            <Prose
              text={String.raw`$r_{\rm drag}=147$ Mpc is a \emph{comoving} length. How large is the BAO feature in proper units at $z=0.5$ and what angle does it subtend?`}
            />
          }
          solution={
            <Prose
              text={String.raw`Proper length $=147/(1+z)=98$ Mpc. Angle: $\theta=r_{\rm drag}/D_M(z)=147/1951=0.0753$~rad $=4.3^\circ$ (equivalently $98/D_A=98/1301$).
Both ways of computing give the same answer --- a good consistency check that comoving length divided by comoving distance equals proper length divided by angular-diameter distance.`}
            />
          }
        />
        <SelfCheck>
          <NoteList
            ordered
            items={[
              String.raw`Why does the existence of dark matter let us form galaxies \emph{earlier} than baryons alone?`,
              String.raw`How would the CMB peak heights change if $\Oc h^2$ were doubled at fixed $\Ob h^2$?`,
              String.raw`Show that $\lambda_J$ at $z_*$ for a cold neutral gas ($c_s\sim6\kms$, $\rho=\Ob\rhoc(1+z_*)^3$) is $\sim$ tens of parsecs.`,
            ]}
          />
        </SelfCheck>
      </NoteSection>

      <NoteSection id="sec:inventory" kicker="Section 11" title="The cosmic inventory in one table">
        <NoteTable
          widths={['28%', '16%', '56%']}
          head={[String.raw`\textbf{Component}`, String.raw`$\Omega$`, String.raw`\textbf{Notes}`]}
          rows={[
            [
              'Dark energy (cosmological constant)',
              '0.685',
              String.raw`$w=-1.03\pm0.03$, $\rho_\Lambda c^2=5.3\times10^{-10}$ J m$^{-3}$`,
            ],
            ['Cold dark matter', '0.264', String.raw`$\Oc h^2=0.120$`],
            [
              'Baryons',
              '0.049',
              String.raw`only $\sim10\%$ of these are in stars; most baryons are warm-hot intergalactic and circumgalactic gas`,
            ],
            [
              'Stars',
              String.raw`$\approx0.003$--$0.005$`,
              String.raw`[R34] (Fukugita \& Peebles 2004: $\Omega_*\approx0.0027$ for $h=0.7$)`,
            ],
            ['Photons', String.raw`$5.4\times10^{-5}$`, String.raw`$T_0=2.7255$ K`],
            [
              'Neutrinos (massless limit)',
              String.raw`$3.7\times10^{-5}$`,
              String.raw`$\sum m_\nu<0.12$ eV: massive $\Omega_\nu h^2=\sum m_\nu/93.1$ eV`,
            ],
            ['Curvature', String.raw`$0.0007\pm0.0019$`, 'consistent with flat'],
          ]}
        />
        <KeyIdea title="Coach’s summary of the standard model">
          <Prose
            text={String.raw`Six parameters --- $\Ob h^2$, $\Oc h^2$, $\theta_*$, $\tau$, $A_s$, $n_s$ --- fit the entire CMB temperature and polarisation spectra, BBN abundances, BAO and supernova distances, and the growth of structure.
Everything else ($H_0$, $\Om$, $\sigma_8$, age) is derived. Knowing which six are fundamental tells you what is \emph{measured} and what is \emph{derived}.`}
          />
        </KeyIdea>
      </NoteSection>

      <NoteSection
        id="sec:playbook"
        kicker="Section 12"
        title="Problem-solving playbook (coach’s checklist)"
      >
        <Sub id="playbook-setup" title="Setup protocol" />
        <NoteList
          ordered
          items={[
            'Write down what is given and what the target is, with units.',
            String.raw`Identify the regime: radiation, matter, $\Lambda$ or mixed? Which term in $E^2(z)$ dominates?`,
            'Decide whether you need a closed form (limiting case) or a numerical integral (Simpson with 4--6 intervals is enough for olympiad accuracy).',
            String.raw`State the cosmological model explicitly in your answer (“flat, $\Om=0.3$, $H_0=70$”).`,
            'Do a limiting-case check (EdS, empty, de Sitter).',
          ]}
        />

        <Sub id="playbook-mental" title="Mental numbers that save minutes" />
        <NoteTable
          widths={['44%', '56%']}
          head={[String.raw`\textbf{Quantity}`, String.raw`\textbf{Value}`]}
          rows={[
            [String.raw`$1/H_0$`, String.raw`$978\,\mathrm{Gyr}/(H_0/\kmsMpc)$, so $14$~Gyr for $H_0=70$`],
            [String.raw`$c/H_0$`, String.raw`$3000\,h^{-1}$ Mpc $=4.3$ Gpc`],
            [
              String.raw`$\rhoc$`,
              String.raw`$2.775\times10^{11}h^2\Msun\mathrm{Mpc^{-3}}\approx10^{-26}$ kg m$^{-3}$`,
            ],
            ['Age (EdS)', String.raw`$\tfrac23\times$ Hubble time`],
            [
              String.raw`Age (flat $\Lambda$CDM, $\Om=0.3$)`,
              String.raw`$\approx0.96\times$ Hubble time`,
            ],
            [
              String.raw`$z$ of equality`,
              String.raw`$\approx3400$ ($T\approx9300$ K, $kT\approx0.8$ eV)`,
            ],
            [String.raw`$z$ of decoupling`, String.raw`$\approx1090$ ($T\approx3000$ K)`],
            [String.raw`$z$ of reionisation`, String.raw`$\approx8$`],
            [
              'CMB photon density',
              String.raw`$411$ cm$^{-3}$, mean energy $2.70kT=6.3\times10^{-4}$ eV`,
            ],
            ['Baryon-to-photon ratio', String.raw`$6\times10^{-10}$`],
          ]}
        />

        <Sub id="playbook-errors" title="Eight common errors (from marking real scripts)" />
        <NoteList
          ordered
          items={[
            String.raw`Using $d=cz/H_0$ at $z\gtrsim0.2$.`,
            String.raw`Forgetting to square $h$ in $\rhoc\propto h^2$.`,
            String.raw`Writing $D_{LS}=D_A(z_S)-D_A(z_L)$; it is $[D_M(z_S)-D_M(z_L)]/(1+z_S)$ (flat).`,
            'Treating the Hubble radius as the observable universe.',
            String.raw`Using $\nu_{\max}=c/\lambda_{\max}$ for the CMB.`,
            'Mixing comoving and proper lengths, especially for BAO and horizons.',
            String.raw`Using Saha's $z\approx1400$ as the CMB redshift without comment.`,
            String.raw`Quoting the \emph{lookback time} as the \emph{age at that redshift}: age at $z$ is $t_0-t_{\rm lb}$ (e.g.\ $z=1$: $13.79-7.95=5.84$~Gyr).`,
          ]}
        />
        <CoachNote>
          <Prose
            text={String.raw`In the actual IOAA you often get a two-page “Data Analysis” problem with a table of supernova magnitudes, or CMB multipoles, or galaxy redshifts and distances.
Always (1) plot, (2) linearise (log--log or $v$ vs.\ $d$), (3) state uncertainties and units, (4) say what the fit \emph{means} physically. Marks come from the interpretation as much as from the numbers.`}
          />
        </CoachNote>
      </NoteSection>

      <NoteSection id="sec:practice" kicker="Section 13" title="Practice problems">
        <Prose text={String.raw`(Work each yourself before checking the short answers.)`} />
        <NoteList
          ordered
          labels={['P1.', 'P2.', 'P3.', 'P4.', 'P5.', 'P6.', 'P7.', 'P8.']}
          items={[
            String.raw`Compute $\rhoc$ for $H_0=72\kmsMpc$ in $\mathrm{kg\,m^{-3}}$ and in protons per $\mathrm{m^3}$.`,
            String.raw`In a flat matter-only universe with $H_0=70\kmsMpc$, find the age. Why was this a problem in the 1990s?`,
            String.raw`At what observed frequency does the CMB intensity per unit frequency peak? Per unit wavelength (give $\lambda$)? Explain why $\nu_{\max}\lambda_{\max}\neq c$.`,
            String.raw`Compute $\mu$ at $z=0.1$ using (a) $D=cz/H_0$, (b) $D_L=\frac{cz}{H_0}[1+(1-q_0)z/2]$ with $q_0=-0.53$, ($H_0=67.4$). Compare with the exact $38.39$.`,
            String.raw`Find the Einstein radius of a $1\Msun$ star at $D_L=4$ kpc lensing a source at $D_S=8$ kpc.`,
            String.raw`For $\Om=0.3,\OL=0.7$, at what $z$ does the universe change from deceleration to acceleration?`,
            String.raw`The CMB dipole has amplitude $3.36$ mK. What is our speed relative to the CMB frame?`,
            String.raw`The CMB photon density today is $411$ cm$^{-3}$. What was it at $z=1090$? How many photons per baryon at recombination, given $\eta=6.1\times10^{-10}$?`,
          ]}
        />
        <SubHead>Short answers.</SubHead>
        <NoteTable
          widths={['12%', '88%']}
          rows={[
            ['P1:', String.raw`$9.74\times10^{-27}$ kg m$^{-3}$, 5.8 protons m$^{-3}$`],
            ['P2:', String.raw`$\tfrac23/H_0=9.3$ Gyr, younger than globular clusters`],
            ['P3:', String.raw`$160$ GHz; $\lambda=1.06$ mm; $\nu_{\max}\lambda_{\max}=c/1.76$`],
            ['P4:', String.raw`(a) $38.24$ (b) $38.40$ (exact $38.39$)`],
            ['P5:', String.raw`$\theta_E\approx1.0$ mas`],
            ['P6:', String.raw`$z=0.67$`],
            ['P7:', String.raw`$370\kms$`],
            [
              'P8:',
              String.raw`$n_\gamma\propto(1+z)^3\to5.3\times10^{11}$ cm$^{-3}$; $1/\eta=1.6\times10^{9}$ photons per baryon`,
            ],
          ]}
        />
      </NoteSection>

      <NoteSection id="sec:constants" kicker="Appendix A" title="Constants and conversion factors">
        <NoteTable
          widths={['28%', '14%', '58%']}
          head={[
            String.raw`\textbf{Quantity}`,
            String.raw`\textbf{Symbol}`,
            String.raw`\textbf{Value}`,
          ]}
          rows={[
            ['Speed of light', String.raw`$c$`, String.raw`$2.99792458\times10^{8}$ m s$^{-1}$`],
            [
              'Gravitational constant',
              String.raw`$G$`,
              String.raw`$6.6743\times10^{-11}$ m$^3$ kg$^{-1}$ s$^{-2}$`,
            ],
            [
              'Boltzmann constant',
              String.raw`$k_B$`,
              String.raw`$1.380649\times10^{-23}$ J K$^{-1}$ $=8.617\times10^{-5}$ eV K$^{-1}$`,
            ],
            ['Planck constant', String.raw`$h$`, String.raw`$6.62607\times10^{-34}$ J s`],
            [
              'Radiation constant',
              String.raw`$a_{\rm rad}$`,
              String.raw`$7.5657\times10^{-16}$ J m$^{-3}$ K$^{-4}$`,
            ],
            ['Proton mass', String.raw`$m_p$`, String.raw`$1.67262\times10^{-27}$ kg`],
            ['Electron rest energy', String.raw`$m_ec^2$`, String.raw`$0.5110$ MeV`],
            ['Thomson cross-section', String.raw`$\sigma_T$`, String.raw`$6.6525\times10^{-29}$ m$^2$`],
            ['Solar mass', String.raw`$\Msun$`, String.raw`$1.989\times10^{30}$ kg`],
            ['Parsec', 'pc', String.raw`$3.0857\times10^{16}$ m`],
            ['Year', 'yr', String.raw`$3.156\times10^{7}$ s`],
            [String.raw`$H_0=1\kmsMpc$`, '', String.raw`$3.2408\times10^{-20}$ s$^{-1}$`],
            ['Wien constant', String.raw`$b$`, String.raw`$2.8978\times10^{-3}$ m K`],
          ]}
        />
      </NoteSection>

      <NoteSection id="sec:formulas" kicker="Appendix B" title="Master formula sheet">
        <NoteTable
          widths={['26%', '74%']}
          head={[String.raw`\textbf{Topic}`, String.raw`\textbf{Formula}`]}
          rows={[
            ['Redshift', String.raw`$1+z=\lambda_{\rm obs}/\lambda_{\rm em}=a_0/a$`],
            ['Hubble law', String.raw`$v=H_0d$, $d\simeq cz/H_0$ ($z\ll1$)`],
            [
              'Friedmann',
              String.raw`$H^2=\frac{8\pi G}{3}\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}{3}$`,
            ],
            [
              'Acceleration',
              String.raw`$\frac{\ddot a}{a}=-\frac{4\pi G}{3}(\rho+3P/c^2)+\frac{\Lambda c^2}{3}$`,
            ],
            [
              'Fluid equation',
              String.raw`$\dot\rho+3H(\rho+P/c^2)=0$, $\rho\propto a^{-3(1+w)}$`,
            ],
            ['Critical density', String.raw`$\rhoc=3H^2/(8\pi G)$`],
            [
              String.raw`$E(z)$`,
              String.raw`$\sqrt{\Or(1+z)^4+\Om(1+z)^3+\Ok(1+z)^2+\OL}$`,
            ],
            ['Comoving distance', String.raw`$D_C=\frac{c}{H_0}\int_0^z\frac{\dd z'}{E(z')}$`],
            [
              'Distances',
              String.raw`$D_A=D_M/(1+z)$, $D_L=(1+z)D_M$, $D_L=(1+z)^2D_A$`,
            ],
            ['Distance modulus', String.raw`$\mu=m-M=5\log_{10}(D_L/10\,\mathrm{pc})$`],
            [
              'Look-back time',
              String.raw`$t_{\rm lb}=\frac1{H_0}\int_0^z\frac{\dd z'}{(1+z')E(z')}$`,
            ],
            ['Age', String.raw`$t_0=\frac1{H_0}\int_0^\infty\frac{\dd z}{(1+z)E(z)}$`],
            [
              String.raw`Flat $\Lambda$CDM age`,
              String.raw`$t_0=\frac{2}{3H_0\sqrt{\OL}}\operatorname{arsinh}\sqrt{\OL/\Om}$`,
            ],
            ['Deceleration', String.raw`$q_0=\Om/2-\OL$`],
            ['CMB temperature', String.raw`$T=T_0(1+z)$`],
            ['Photon number density', String.raw`$n_\gamma=411\ \mathrm{cm^{-3}}\,(T/T_0)^3$`],
            ['Neutrino temperature', String.raw`$T_\nu=(4/11)^{1/3}T_\gamma$`],
            [
              'Saha equation',
              String.raw`$\frac{x^2}{1-x}=\frac{1}{\eta n_\gamma}\big(\frac{m_ekT}{2\pi\hbar^2}\big)^{3/2}e^{-B/kT}$`,
            ],
            ['Einstein radius', String.raw`$\theta_E=\sqrt{\frac{4GM}{c^2}\frac{D_{LS}}{D_LD_S}}$`],
            ['Jeans length', String.raw`$\lambda_J=c_s\sqrt{\pi/(G\rho)}$`],
            ['Virial mass', String.raw`$M\sim\sigma^2R/G$`],
            ['Dipole velocity', String.raw`$v=c\,\Delta T/T_0$`],
          ]}
        />
      </NoteSection>
    </>
  )
}

const references: Array<[string, string]> = [
  [
    'R1',
    String.raw`Planck Collaboration (2020). Planck 2018 results. VI. Cosmological parameters. \emph{Astron.\ Astrophys.} 641, A6. (Also Planck 2018 I for the dipole.)`,
  ],
  [
    'R2',
    String.raw`Eisenstein, D.J.\ et al.\ (2005). Detection of the baryon acoustic peak in the large-scale correlation function of SDSS luminous red galaxies. \emph{ApJ} 633, 560.`,
  ],
  [
    'R3',
    String.raw`DESI Collaboration (2025). DESI DR2 Results II: Measurements of baryon acoustic oscillations and cosmological constraints. arXiv:2503.14738.`,
  ],
  [
    'R4',
    String.raw`Riess, A.G.\ et al.\ (2022). A comprehensive measurement of the local value of the Hubble constant with 1 km/s/Mpc uncertainty from HST and SH0ES. \emph{ApJ Lett.} 934, L7.`,
  ],
  [
    'R5',
    String.raw`Freedman, W.L.\ et al.\ (2021). Measurements of the Hubble constant: tensions in perspective. \emph{ApJ} 919, 16. (TRGB calibration; see also the CCHP JWST updates.)`,
  ],
  [
    'R6',
    String.raw`Benedict, G.F.\ et al.\ (2007). Hubble Space Telescope fine guidance sensor parallaxes of Galactic Cepheid variable stars: period--luminosity relations. \emph{AJ} 133, 1810.`,
  ],
  [
    'R7',
    String.raw`Phillips, M.M.\ (1993). The absolute magnitudes of Type Ia supernovae. \emph{ApJ} 413, L105.`,
  ],
  ['R8', String.raw`Fixsen, D.J.\ (2009). The temperature of the cosmic microwave background. \emph{ApJ} 707, 916.`],
  ['R9', String.raw`Hogg, D.W.\ (1999). Distance measures in cosmology. arXiv:astro-ph/9905116.`],
  [
    'R10',
    String.raw`Davis, T.M.\ \& Lineweaver, C.H.\ (2004). Expanding confusion: common misconceptions of cosmological horizons and the superluminal expansion of the universe. \emph{PASA} 21, 97.`,
  ],
  ['R11', String.raw`Weinberg, S.\ (1989). The cosmological constant problem. \emph{Rev.\ Mod.\ Phys.} 61, 1.`],
  [
    'R12',
    String.raw`Fields, B.D., Olive, K.A., Yeh, T.-H.\ \& Young, C.\ (2020). Big-Bang nucleosynthesis after Planck. \emph{JCAP} 03, 010. Also Kolb \& Turner, \emph{The Early Universe} (Addison-Wesley, 1990).`,
  ],
  [
    'R13',
    String.raw`Cooke, R.J.\ et al.\ (2018). Precision measures of the primordial abundance of deuterium. \emph{ApJ} 855, 102.`,
  ],
  [
    'R14',
    String.raw`Riess, A.G.\ et al.\ (1998). Observational evidence from supernovae for an accelerating universe and a cosmological constant. \emph{AJ} 116, 1009.`,
  ],
  [
    'R15',
    String.raw`Perlmutter, S.\ et al.\ (1999). Measurements of $\Omega$ and $\Lambda$ from 42 high-redshift supernovae. \emph{ApJ} 517, 565.`,
  ],
  [
    'R16',
    String.raw`Goldhaber, G.\ et al.\ (2001). Timescale stretch parameterization of Type Ia supernova B-band light curves. \emph{ApJ} 558, 359.`,
  ],
  [
    'R17',
    String.raw`Noterdaeme, P.\ et al.\ (2011). The evolution of the cosmic microwave background temperature: measurements of $T_{\rm CMB}$ at high redshift from carbon monoxide excitation. \emph{A\&A} 526, L7.`,
  ],
  ['R18', String.raw`Peebles, P.J.E.\ (1968). Recombination of the primeval plasma. \emph{ApJ} 153, 1.`],
  [
    'R19',
    String.raw`Zel'dovich, Ya.B., Kurt, V.G.\ \& Sunyaev, R.A.\ (1968). Recombination of hydrogen in the hot model of the universe. \emph{Zh.\ Eksp.\ Teor.\ Fiz.} 55, 278.`,
  ],
  [
    'R20',
    String.raw`Lema\^itre, G.\ (1927). Un univers homog\`ene de masse constante et de rayon croissant. \emph{Ann.\ Soc.\ Sci.\ Bruxelles} 47, 49.`,
  ],
  [
    'R21',
    String.raw`Hubble, E.\ (1929). A relation between distance and radial velocity among extra-galactic nebulae. \emph{Proc.\ Natl.\ Acad.\ Sci.\ USA} 15, 168.`,
  ],
  [
    'R22',
    String.raw`Penzias, A.A.\ \& Wilson, R.W.\ (1965). A measurement of excess antenna temperature at 4080 Mc/s. \emph{ApJ} 142, 419.`,
  ],
  [
    'R23',
    String.raw`Dicke, R.H., Peebles, P.J.E., Roll, P.G.\ \& Wilkinson, D.T.\ (1965). Cosmic black-body radiation. \emph{ApJ} 142, 414.`,
  ],
  [
    'R24',
    String.raw`Mather, J.C.\ et al.\ (1994). Measurement of the cosmic microwave background spectrum by the COBE FIRAS instrument. \emph{ApJ} 420, 439.`,
  ],
  [
    'R25',
    String.raw`Zwicky, F.\ (1933). Die Rotverschiebung von extragalaktischen Nebeln. \emph{Helv.\ Phys.\ Acta} 6, 110.`,
  ],
  [
    'R26',
    String.raw`Rubin, V.C., Ford, W.K.\ \& Thonnard, N.\ (1980). Rotational properties of 21 Sc galaxies. \emph{ApJ} 238, 471.`,
  ],
  [
    'R27',
    String.raw`Clowe, D.\ et al.\ (2006). A direct empirical proof of the existence of dark matter. \emph{ApJ Lett.} 648, L109.`,
  ],
  [
    'R28',
    String.raw`Navarro, J.F., Frenk, C.S.\ \& White, S.D.M.\ (1996). The structure of cold dark matter halos. \emph{ApJ} 462, 563.`,
  ],
  [
    'R29',
    String.raw`Milgrom, M.\ (1983). A modification of the Newtonian dynamics as a possible alternative to the hidden mass hypothesis. \emph{ApJ} 270, 365.`,
  ],
  [
    'R30',
    String.raw`International Olympiad on Astronomy and Astrophysics (IOAA), official syllabus and past papers (published by the organising committees; check the current edition).`,
  ],
  [
    'R30b',
    String.raw`BICEP/Keck Collaboration (2021). Improved constraints on primordial gravitational waves using Planck, WMAP, and BICEP/Keck observations through the 2018 observing season. \emph{Phys.\ Rev.\ Lett.} 127, 151301.`,
  ],
  [
    'R31',
    String.raw`Guth, A.H.\ (1981). Inflationary universe: a possible solution to the horizon and flatness problems. \emph{Phys.\ Rev.\ D} 23, 347.`,
  ],
  ['R32', String.raw`Linde, A.D.\ (1982). A new inflationary universe scenario. \emph{Phys.\ Lett.\ B} 108, 389.`],
  [
    'R33',
    String.raw`Albrecht, A.\ \& Steinhardt, P.J.\ (1982). Cosmology for grand unified theories with radiatively induced symmetry breaking. \emph{Phys.\ Rev.\ Lett.} 48, 1220.`,
  ],
  [
    'R34',
    String.raw`Fukugita, M.\ \& Peebles, P.J.E.\ (2004). The cosmic energy inventory. \emph{ApJ} 616, 643.`,
  ],
]

const textbooks = [
  String.raw`B.\ Ryden, \emph{Introduction to Cosmology}, 2nd ed., Cambridge University Press, 2016 --- the best first book.`,
  String.raw`A.\ Liddle, \emph{An Introduction to Modern Cosmology}, 3rd ed., Wiley, 2015 --- short and exam-friendly.`,
  String.raw`B.\ Carroll \& D.\ Ostlie, \emph{An Introduction to Modern Astrophysics}, 2nd ed., Pearson, 2007 --- chapters 29--30.`,
  String.raw`S.\ Dodelson \& F.\ Schmidt, \emph{Modern Cosmology}, 2nd ed., Academic Press, 2020 --- for the CMB and structure formation.`,
  String.raw`J.\ Peacock, \emph{Cosmological Physics}, Cambridge University Press, 1999 --- advanced, rewarding.`,
  String.raw`Particle Data Group, \emph{Review of Particle Physics}, “Astrophysical constants” and “Cosmological parameters” sections (updated every two years) --- authoritative numbers.`,
]

export function CosmologyReferences() {
  return (
    <section className="chapter-section cos-section" id="sec:refs" aria-labelledby="sec:refs-title">
      <header className="cos-section__head">
        <span className="chapter-kicker">References</span>
        <h2 id="sec:refs-title">References and further study</h2>
      </header>
      <ol className="cos-refs">
        {references.map(([id, text]) => (
          <li id={`ref-${id}`} key={id}>
            <span className="cos-refs__id">[{id}]</span>
            <p className="cos-p">
              <Rich>{text}</Rich>
            </p>
          </li>
        ))}
      </ol>

      <h3 className="cos-sub" id="textbooks">
        Recommended textbooks (for deeper study)
      </h3>
      <ul className="cos-list cos-list--plain">
        {textbooks.map((text) => (
          <li key={text.slice(0, 24)}>
            <div>
              <p className="cos-p">
                <Rich>{text}</Rich>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
