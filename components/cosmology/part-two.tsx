import { Eq, P, Prose } from './note-rich-text'
import {
  CmbSpectrumChart,
  CosmicTimeline,
  PlanckSpectrumChart,
  RotationCurveChart,
} from './note-charts'
import {
  CoachNote,
  CommonTrap,
  Derivation,
  KeyIdea,
  NoteFigure,
  NoteList,
  NoteSection,
  NoteTable,
  SelfCheck,
  Sub,
  SubHead,
  WorkedProblem,
} from './note-ui'

export function CosmologyPartTwo() {
  return (
    <>
      <NoteSection id="sec:thermal" kicker="Section 5" title="Thermal history of the universe">
        <Sub id="central-scaling-law" title="The central scaling law" />
        <Prose text={String.raw`Radiation that was a blackbody at emission remains a blackbody with`} />
        <Eq>{String.raw`T(z)=T_0(1+z),\qquad n_\gamma=\frac{2\zeta(3)}{\pi^2}\Big(\frac{kT}{\hbar c}\Big)^3=410.7\ \mathrm{cm^{-3}}\ (T_0),\qquad
u_\gamma=a_{\mathrm{rad}}T^4,`}</Eq>
        <Prose
          text={String.raw`where $a_{\mathrm{rad}}=7.566\times10^{-16}\ \mathrm{J\,m^{-3}\,K^{-4}}$. Today $u_\gamma=4.17\times10^{-14}$~J~m$^{-3}$, so $\rho_\gamma c^2/\rhoc c^2=\Omega_\gamma h^2=2.47\times10^{-5}$.
Adding three neutrino species (massless, $T_\nu=(4/11)^{1/3}T_\gamma=1.95$~K) increases radiation by $1+\tfrac78(4/11)^{4/3}N_{\rm eff}=1.69$ (for $N_{\rm eff}=3.046$): $\Or h^2=4.18\times10^{-5}$.`}
        />
        <Prose
          text={String.raw`\textbf{Real observational check.} Absorption lines of CO in the damped Lyman-$\alpha$ system at $z\simeq2.42$ measure $T=9.15\pm0.72$~K [R17]; the expectation is $2.7255\times3.42=9.32$~K. Brilliant, direct confirmation that $T\propto(1+z)$.`}
        />
        <Prose
          text={String.raw`The baryon-to-photon ratio is the single number that controls nucleosynthesis and recombination:`}
        />
        <Eq>{String.raw`\eta\equiv\frac{n_b}{n_\gamma}=6.1\times10^{-10}\quad(\Ob h^2=0.0224).`}</Eq>
        <Prose text={String.raw`So there are $\sim1.6\times10^{9}$ photons per baryon.`} />

        <Sub id="thermal-timeline" title="Timeline (to scale in log-time)" />
        <NoteFigure
          number={5}
          caption={
            <P>{String.raw`Cosmic history on a logarithmic time axis (time runs downward; each tick is a factor $10^{10}$). Coloured bar: orange = inflation, red = radiation-dominated, blue = matter-dominated, green = dark-energy-dominated.
Radiation domination lasts $\sim10^{12}$ s, i.e.\ about $5\times10^{4}$ yr; matter domination $\sim10$ Gyr; most of cosmic history by \emph{linear} time is matter/$\Lambda$ era.`}</P>
          }
        >
          <CosmicTimeline />
        </NoteFigure>

        <Sub
          id="neutrino-decoupling"
          title="Neutrino decoupling and the electron–positron annihilation"
        />
        <Prose
          text={String.raw`Weak interactions $e^\pm\nu\leftrightarrow e^\pm\nu$ keep neutrinos in equilibrium while their rate exceeds $H$. Rate $\propto G_F^2T^5$ and $H\propto T^2$, so the rate falls faster than $H$ and neutrinos decouple at $kT\sim1$ MeV ($t\sim1$ s).
Soon after, $kT$ drops below $m_ec^2=0.511$ MeV and $e^\pm$ annihilate, \emph{heating the photons but not the already-decoupled neutrinos}. Entropy conservation gives`}
        />
        <Eq>{String.raw`\frac{T_\nu}{T_\gamma}=\Big(\frac4{11}\Big)^{1/3}=0.714,\qquad T_\nu(\text{today})=1.95\ \mathrm{K}.`}</Eq>
        <Prose
          text={String.raw`Observationally $N_{\rm eff}=2.99\pm0.17$ [R1]: consistent with exactly three light neutrino species (theory: $3.044$).`}
        />

        <Sub id="bbn" title="Big Bang nucleosynthesis (BBN)" />
        <Prose
          text={String.raw`\textbf{Step 1: neutron-to-proton ratio.} While weak rates are fast, $n/p=\exp(-\Delta m\,c^2/kT)$ with $\Delta m\,c^2=1.293$ MeV. Freeze-out near $kT\approx0.8$ MeV gives $n/p\approx0.2\to$ about $1/6$ after accounting for the continued interconversion.
Free neutrons then decay with $\tau_n\approx880$ s until nuclei form.`}
        />
        <Prose
          text={String.raw`\textbf{Step 2: deuterium bottleneck.} Deuterium (binding $2.22$ MeV) is destroyed by photons until $kT\approx0.07$ MeV (because there are $\sim10^{9}$ photons per baryon, the high-energy tail of the blackbody survives much longer than $kT\sim B$), i.e.\ at $t\approx3$ min. Almost every neutron then ends up in $^{4}$He.`}
        />
        <WorkedProblem
          number={5}
          title="Helium mass fraction from BBN"
          statement={
            <Prose
              text={String.raw`Take $n/p=1/6$ at freeze-out (around 1 s) and $\tau_n=880$ s, with nucleosynthesis starting at $t=150$ s. Estimate the primordial helium mass fraction $Y_p$.`}
            />
          }
          solution={
            <Prose
              text={String.raw`Neutrons decay: $n/p=\tfrac16\,e^{-150/880}=0.167\times0.843=0.1405\approx1/7.1$.
All neutrons end in $^{4}$He (2 n + 2 p), so $Y_p=\dfrac{2(n/p)}{1+n/p}=\dfrac{2\times0.1405}{1.1405}=0.246$.
Observed $Y_p=0.245\pm0.003$ [R12]; Planck-era SBBN prediction $0.247$. A good estimate because $^{4}$He is so tightly bound that no neutron is left unburnt.
Notice how robust this is: $Y_p$ depends only weakly on $\eta$ (logarithmically), strongly on the freeze-out temperature and on $N_{\rm eff}$.`}
            />
          }
        />
        <NoteTable
          widths={['22%', '24%', '24%', '30%']}
          head={[
            String.raw`\textbf{Isotope}`,
            String.raw`\textbf{Predicted (Planck $\Ob h^2$)}`,
            String.raw`\textbf{Observed}`,
            String.raw`\textbf{Comment}`,
          ]}
          rows={[
            [String.raw`$^{4}$He mass fraction`, String.raw`$0.247$`, String.raw`$0.245\pm0.003$`, 'excellent'],
            [
              'D/H',
              String.raw`$2.5\times10^{-5}$`,
              String.raw`$(2.53\pm0.03)\times10^{-5}$ [R13]`,
              'excellent; best baryometer',
            ],
            ['$^{3}$He/H', String.raw`$\sim1\times10^{-5}$`, String.raw`$\sim10^{-5}$`, 'consistent'],
            [
              '$^{7}$Li/H',
              String.raw`$\sim5\times10^{-10}$`,
              String.raw`$\sim1.6\times10^{-10}$`,
              String.raw`\textbf{factor $\sim3$ discrepancy: the lithium problem}`,
            ],
          ]}
        />
        <KeyIdea>
          <Prose
            text={String.raw`Three independent baryon counts agree: BBN (D/H), CMB (peak heights), and the Lyman-$\alpha$ forest give $\Ob h^2\approx0.022$, i.e.\ baryons are only $\approx5\%$ of the critical density.
Since $\Om=0.3$, \emph{at least 80\% of matter is non-baryonic}. This is the cleanest argument for non-baryonic dark matter.`}
          />
        </KeyIdea>

        <Sub id="recombination-saha" title="Recombination and the Saha equation" />
        <Derivation title="Saha equation for hydrogen ionisation">
          <Prose text={String.raw`In thermal equilibrium, $p+e^-\leftrightarrow\mathrm H+\gamma$ gives`} />
          <Eq>{String.raw`\frac{n_en_p}{n_{\mathrm H}}=\Big(\frac{m_ekT}{2\pi\hbar^2}\Big)^{3/2}e^{-B/kT},\quad B=13.6\ \mathrm{eV}.`}</Eq>
          <Prose
            text={String.raw`With ionisation fraction $x=n_e/(n_p+n_{\mathrm H})$ and $n_b=\eta n_\gamma$, $n_e=n_p=xn_b$:`}
          />
          <Eq>{String.raw`\boxed{\frac{x^2}{1-x}=\frac1{\eta\,n_\gamma}\Big(\frac{m_ekT}{2\pi\hbar^2}\Big)^{3/2}e^{-B/kT}}`}</Eq>
        </Derivation>
        <Prose text={String.raw`Numerical solution with $\eta=6.1\times10^{-10}$:`} />
        <NoteTable
          widths={['14%', '18%', '18%', '26%', '24%']}
          alignment={['right', 'right', 'right', 'right', 'left']}
          head={[
            String.raw`$x$`,
            String.raw`$T$ (K)`,
            String.raw`$kT$ (eV)`,
            String.raw`$z=T/T_0-1$`,
            'Comment',
          ]}
          rows={[
            ['0.9', '4040', '0.348', '1480', 'mostly ionised'],
            ['0.5', '3760', '0.324', '1380', String.raw`Saha “half-recombined”`],
            ['0.1', '3440', '0.296', '1260', 'mostly neutral'],
          ]}
        />
        <Prose
          text={String.raw`Note that recombination happens at $kT\approx0.3$ eV, \emph{not} at $kT=13.6$ eV --- by a factor $\sim40$. The reason is the huge number of photons per baryon ($1/\eta\sim10^{9}$): even when the mean photon energy is far below $B$,
there are enough photons in the Wien tail to re-ionise every atom. The exponent $e^{-B/kT}$ must fight a pre-factor $\sim1/\eta$, so $B/kT\approx\ln(1/\eta)+\ldots\approx 40$.`}
        />
        <CommonTrap>
          <Prose
            text={String.raw`The Saha $x=0.5$ redshift ($\approx1380$) is \emph{not} the redshift of the CMB ($z_*=1090$). Real recombination lags Saha because the $n=2\to1$ route is a bottleneck: direct capture to the ground state emits a photon that immediately re-ionises another atom, so hydrogen must go through $n=2$ and escape via the two-photon $2s\to1s$ decay or by redshifting out of Ly$\alpha$ (Peebles 1968; Zel'dovich, Kurt \& Sunyaev 1968 [R18,R19]).
In an olympiad, if the problem says “use Saha”, give the Saha number and \emph{remark} that the real value is $z\approx1100$.`}
          />
        </CommonTrap>
        <Prose
          text={String.raw`\textbf{Photon decoupling} ($z_*=1090$, $T_*=2973$ K, age $0.371$ Myr) is defined when the photon mean free path first exceeds the Hubble radius: $n_e\sigma_Tc\sim H$, with $\sigma_T=6.65\times10^{-29}\ \mathrm{m^2}$. The resulting thickness of the last-scattering surface is $\Delta z\approx80$.`}
        />
        <SelfCheck>
          <NoteList
            ordered
            items={[
              String.raw`Show that $T_\nu=(4/11)^{1/3}T_\gamma$ follows from conservation of comoving entropy $g_{*s}T^3a^3$ ($g_{*s}$ goes from $11/2$ to $2$ for photons).`,
              String.raw`Why would Saha give recombination at 13.6 eV if the universe had $\eta\sim1$?`,
              String.raw`At $z_*=1090$ the CMB blackbody has peak wavelength (per unit wavelength) $\lambda_{\max}=2.898\times10^{-3}/2973=0.97\ \mu$m. What is it today? ($1.06$ mm.)`,
            ]}
          />
        </SelfCheck>
      </NoteSection>

      <NoteSection id="sec:cmb" kicker="Section 6" title="The cosmic microwave background">
        <Sub id="cmb-discovery" title="Discovery and the blackbody spectrum" />
        <Prose
          text={String.raw`Penzias \& Wilson (1965) found an excess antenna temperature of $\sim3.5$~K at 4.08 GHz [R22]; Dicke et al.\ interpreted it as relic radiation [R23].
COBE/FIRAS (Mather et al.\ 1994 [R24]) measured the spectrum to be a blackbody with $T=2.7255\pm0.0006$~K [R8] --- the most perfect blackbody ever measured; deviations are $<50$ parts per million.`}
        />
        <NoteFigure
          number={6}
          caption={
            <P>{String.raw`Planck function $I_\nu=\frac{2h\nu^3}{c^2}\big(e^{h\nu/kT}-1\big)^{-1}$ for $T=2.7255$~K. The FIRAS data points [R24] lie on this curve with error bars smaller than the line width.
Note the \emph{frequency} peak is at $160$ GHz ($\lambda=1.87$ mm), different from the \emph{wavelength} peak ($\lambda_{\max}=1.063$ mm from Wien's law).`}</P>
          }
        >
          <PlanckSpectrumChart />
        </NoteFigure>
        <CommonTrap>
          <Prose
            text={String.raw`$\nu_{\max}\neq c/\lambda_{\max}$. For a blackbody $\nu_{\max}=5.879\times10^{10}\,T$~Hz and $\lambda_{\max}=2.898\times10^{-3}/T$~m. Their product is $c/\,1.76\neq c$.
If an exam says “at what wavelength does the CMB peak?” read the question carefully: per unit frequency or per unit wavelength?`}
          />
        </CommonTrap>

        <Sub id="cmb-dipole" title="The dipole: our motion" />
        <Prose
          text={String.raw`The largest anisotropy is a dipole of amplitude $\Delta T=3.362$~mK, caused by our motion relative to the CMB rest frame.
To first order $\Delta T/T=v/c$, so`}
        />
        <Eq>{String.raw`v=c\,\frac{\Delta T}{T_0}=2.998\times10^{8}\times\frac{3.362\times10^{-3}}{2.7255}=370\kms,`}</Eq>
        <Prose
          text={String.raw`directed towards Galactic $(l,b)\approx(264^\circ,+48^\circ)$ [R1]. Correcting for the Sun's motion in the Galaxy and the Milky Way's in the Local Group gives the Local Group's $\sim620\kms$ velocity toward the Great Attractor region.`}
        />

        <Sub id="acoustic-peaks" title="Temperature anisotropies and the acoustic peaks" />
        <Prose
          text={String.raw`After subtracting the dipole, the fluctuations are $\Delta T/T\sim10^{-5}$ ($\sim70\ \mu$K RMS on degree scales). Before recombination, photons and baryons are tightly coupled into a single fluid in which gravity (compressing) fights radiation pressure
(restoring), producing \textbf{acoustic oscillations} with sound speed $c_s=c/\sqrt{3(1+R)}$, $R=3\rho_b/4\rho_\gamma\approx0.63$ at $z_*$. The distance a sound wave can travel before $z_*$ is the \textbf{sound horizon}`}
        />
        <Eq>{String.raw`r_s=\int_0^{t_*}\frac{c_s\,\dd t}{a}=144.4\Mpc\ (\text{comoving}) \quad [R1].`}</Eq>
        <Prose text={String.raw`This gives a physical \emph{standard ruler} at known redshift. Its angular size is`} />
        <Eq>{String.raw`\theta_*=\frac{r_s}{D_M(z_*)}=\frac{144.4}{13\,864}=1.041\times10^{-2}\ \mathrm{rad}=0.596^\circ.`}</Eq>
        <Prose
          text={String.raw`So the acoustic “fundamental” appears at multipole $\ell_A=\pi/\theta_*\approx302$. Observed peaks sit at $\ell_n\simeq\ell_A(n-\varphi_n)$, $\varphi\approx0.2$--$0.3$ (a phase shift from driving effects): $\ell_1\approx220$, $\ell_2\approx540$, $\ell_3\approx810$.`}
        />
        <NoteFigure
          number={7}
          badge="Schematic"
          caption={
            <P>{String.raw`Schematic temperature power spectrum of the CMB. Peak positions follow the Planck 2018 values; the curve between them is drawn by hand and should not be used for numerical data extraction (use the Planck Legacy Archive for real data).`}</P>
          }
        >
          <CmbSpectrumChart />
        </NoteFigure>
        <NoteTable
          widths={['34%', '66%']}
          head={[String.raw`\textbf{Feature of the spectrum}`, String.raw`\textbf{What it measures}`]}
          rows={[
            [
              String.raw`Position of first peak, $\ell_1\approx220$`,
              String.raw`geometry: $\theta_*=r_s/D_M$; $\ell_1\approx220$ $\Rightarrow$ flat (a closed universe would shift it to lower $\ell$)`,
            ],
            [
              'Ratio of odd/even peak heights',
              String.raw`baryon density $\Ob h^2$ (baryon loading enhances compressions)`,
            ],
            [
              'Overall peak heights, third/second peak ratio',
              String.raw`dark matter density $\Oc h^2$ and the epoch of matter--radiation equality`,
            ],
            [
              String.raw`High-$\ell$ damping tail (Silk damping)`,
              'photon diffusion length at recombination; thickness of the last-scattering surface',
            ],
            [
              String.raw`Low-$\ell$ plateau (Sachs--Wolfe)`,
              String.raw`primordial amplitude $A_s=2.1\times10^{-9}$ and spectral tilt $n_s=0.965$`,
            ],
            [
              'Large-angle polarisation bump',
              String.raw`optical depth to reionisation $\tau=0.054\pm0.007$ [R1]`,
            ],
          ]}
        />

        <Sub id="reionisation" title="Reionisation and secondary effects" />
        <Prose
          text={String.raw`The CMB was scattered again by free electrons when the first stars and galaxies ionised the intergalactic medium. The optical depth $\tau=0.054$ corresponds to instantaneous reionisation at $z_{\rm re}\approx7.7$; Gunn--Peterson troughs in quasar spectra show that reionisation was complete by $z\approx6$.
Other secondary effects: Sunyaev--Zel'dovich distortions from hot cluster gas, gravitational lensing of the CMB (smoothing of the peaks).`}
        />
        <WorkedProblem
          number={6}
          title="Where does the CMB come from? (radiation temperature at emission)"
          statement={
            <Prose
              text={String.raw`(a) What was the CMB temperature when the photons were released at $z_*=1090$? (b) At what wavelength \emph{in emission} does the spectral peak (per unit frequency) lie? (c) Compare with the colour of a star.`}
            />
          }
          solution={
            <Prose
              text={String.raw`(a) $T_*=T_0(1+z_*)=2.7255\times1091=2973$~K.
(b) The frequency peak today is $160$ GHz; in the emission frame it was at $\nu=160\times1091=1.75\times10^{14}$~Hz, i.e.\ $\lambda=c/\nu=1.7\ \mu$m (near infrared). The \emph{wavelength} peak by Wien is $0.97\ \mu$m.
(c) A $3000$~K blackbody looks orange-red, like a late-M-dwarf or the glow of an incandescent bulb. The universe at last scattering was a uniform, glowing, orange-white fog at about the temperature of a bright lamp filament --- a good picture to give an examiner.`}
            />
          }
        />
        <SelfCheck>
          <NoteList
            ordered
            items={[
              String.raw`Why is the CMB a good blackbody even though matter and radiation decoupled at $z\sim1000$? (Hint: photon number is conserved after thermalisation at $z\gtrsim10^6$.)`,
              String.raw`If the dipole were due to a real cosmic anisotropy rather than our velocity, how would higher multipoles differ? (Doppler boosting produces a predictable aberration/modulation pattern that Planck detected.)`,
              String.raw`Compute the number of CMB photons in a 1 m$^3$ cube today and their total energy. ($4.1\times10^{8}$; $4.2\times10^{-14}$ J.)`,
            ]}
          />
        </SelfCheck>
      </NoteSection>

      <NoteSection id="sec:darkmatter" kicker="Section 7" title="Dark matter">
        <Sub id="dm-evidence" title="Six independent lines of evidence" />
        <NoteList
          ordered
          items={[
            String.raw`\textbf{Cluster dynamics (Zwicky 1933 [R25])}. The Coma cluster's galaxies move too fast to be bound by their visible mass. Virial theorem: $2K+U=0\Rightarrow M\sim\sigma^2R/G$ (order-unity factor; $\sigma$ = 1D velocity dispersion, $R$ = size).`,
            String.raw`\textbf{Galaxy rotation curves (Rubin, Ford \& Thonnard 1980 [R26])}. Outer rotation speeds are flat instead of declining as $r^{-1/2}$.`,
            String.raw`\textbf{Gravitational lensing}. Mass maps of clusters (weak and strong lensing) show far more mass than gas and stars.`,
            String.raw`\textbf{Bullet Cluster (Clowe et al.\ 2006 [R27])}. In a collision of two clusters, the hot X-ray gas (most of the baryons) lags behind in the middle while lensing mass peaks coincide with the galaxies, which passed through each other: mass and baryons are spatially separated.`,
            String.raw`\textbf{CMB acoustic peaks and BAO}. Peak ratios require $\Oc h^2=0.120$, five times the baryon density [R1].`,
            String.raw`\textbf{Structure formation}. Baryon-only perturbations have $\delta\sim10^{-5}$ at recombination and would grow by only $\sim(1+z_*)\sim10^{3}$ to $\delta\sim10^{-2}\ll1$ today. Dark matter perturbations begin growing at equality, leaving enough time to form galaxies.`,
          ]}
        />
        <NoteFigure
          number={8}
          caption={
            <P>{String.raw`\textbf{Illustrative model} (not a fit to a specific galaxy): a Keplerian-falling disc plus an isothermal halo gives a flat total curve at $\approx200$--$210\kms$. In real spirals, rotation curves stay flat out to at least $30$--$50$ kpc [R26].`}</P>
          }
        >
          <RotationCurveChart />
        </NoteFigure>
        <Derivation title="Why flat rotation implies ρ ∝ r⁻² and M ∝ r">
          <Prose
            text={String.raw`Circular orbit: $v_c^2=GM(<r)/r$. If $v_c$ is constant, $M(<r)=v_c^2r/G\propto r$, so $\dd M/\dd r=4\pi r^2\rho=v_c^2/G\Rightarrow\rho=\dfrac{v_c^2}{4\pi Gr^2}$.
This is the singular isothermal sphere. Simulations of collisionless dark matter instead give the NFW profile $\rho(r)=\rho_s/[(r/r_s)(1+r/r_s)^2]$ [R28], which is $\propto r^{-1}$ inside $r_s$ and $\propto r^{-3}$ outside.`}
          />
        </Derivation>
        <WorkedProblem
          number={7}
          title="Dark-matter fraction from a flat rotation curve"
          statement={
            <Prose
              text={String.raw`A spiral galaxy has a flat rotation curve $v_c=200\kms$ out to $50$ kpc. Its stars plus gas contain $6\times10^{10}\Msun$. Estimate the dark matter fraction inside $50$ kpc.`}
            />
          }
          solution={
            <>
              <Prose
                text={String.raw`$M(<50\ \mathrm{kpc})=v_c^2r/G$ with $r=50\ \mathrm{kpc}=50\times3.0857\times10^{19}=1.543\times10^{21}$~m and $v_c=2\times10^{5}$~m/s:`}
              />
              <Eq>{String.raw`M=\frac{v_c^2r}{G}=\frac{(2\times10^{5})^2(1.543\times10^{21})}{6.674\times10^{-11}}=9.25\times10^{41}\ \mathrm{kg}\approx4.65\times10^{11}\Msun.`}</Eq>
              <Prose
                text={String.raw`Visible matter is $6\times10^{10}/4.65\times10^{11}=13\%$, so dark matter is $\approx87\%$ within $50$ kpc. (For the Milky Way near the Sun, $v_c\approx230\kms$ at $R_0=8.2$ kpc gives $M\approx9\times10^{10}\Msun$ inside the solar orbit, still dark-matter-light; the DM fraction grows outward.)`}
              />
            </>
          }
        />

        <Sub id="dm-what" title="What is dark matter? (And what it is not)" />
        <NoteList
          items={[
            String.raw`\textbf{Not baryonic}: BBN and CMB fix $\Ob h^2$. MACHO microlensing surveys (EROS, MACHO, OGLE) exclude compact objects of $10^{-7}$--$10^{1}\Msun$ as the dominant halo component.`,
            String.raw`\textbf{Not hot}: neutrinos ($\sum m_\nu<0.12$ eV [R1]) free-stream too far and erase small-scale structure.`,
            String.raw`\textbf{Cold, collisionless}: WIMPs, axions, sterile neutrinos, primordial black holes in some mass windows. Direct-detection experiments (LZ, XENONnT, PandaX-4T) have found no signal and set strong limits on WIMP cross-sections.`,
            String.raw`\textbf{Modified gravity alternative}: MOND (Milgrom 1983 [R29]) fits rotation curves well, but struggles with clusters, the CMB spectrum and the Bullet Cluster.`,
          ]}
        />
        <CoachNote>
          <Prose
            text={String.raw`In an exam, do \emph{not} say “dark matter is made of WIMPs.” Say: “The evidence is gravitational. The particle identity is unknown. Candidates include...” IOAA graders reward epistemic precision.`}
          />
        </CoachNote>
        <SelfCheck>
          <NoteList
            ordered
            items={[
              String.raw`Estimate the mass of the Milky Way inside the Sun's orbit using $R_0=8.2$ kpc and $v_c=230\kms$.`,
              String.raw`Why does a spiral galaxy's visible light fall off exponentially but $v_c$ stays flat?`,
              String.raw`Describe a cosmological observation that a pure-MOND universe without particle dark matter has trouble with.`,
            ]}
          />
        </SelfCheck>

        <Sub id="lensing" title="Gravitational lensing: the Einstein radius" />
        <Prose
          text={String.raw`For a point-mass lens of mass $M$ at distance $D_L$, source at $D_S$, with $D_{LS}$ the lens--source (angular-diameter) distance:`}
        />
        <Eq>{String.raw`\theta_E=\sqrt{\frac{4GM}{c^2}\,\frac{D_{LS}}{D_LD_S}}.`}</Eq>
        <Prose
          text={String.raw`In a flat universe $D_{LS}=\dfrac{D_M(z_S)-D_M(z_L)}{1+z_S}$ --- \textbf{not} $D_A(z_S)-D_A(z_L)$ (a very common mistake).`}
        />
        <WorkedProblem
          number={8}
          title="Lensing arcs from a galaxy cluster"
          statement={
            <Prose
              text={String.raw`A cluster of mass $M=10^{14}\Msun$ (treated as a point mass) at $z_L=0.3$ lenses a galaxy at $z_S=1$. Find $\theta_E$ using Table~\ref{tab:dist}.`}
            />
          }
          solution={
            <Prose
              text={String.raw`$D_L=951.1$ Mpc, $D_S=1700.5$ Mpc, $D_{LS}=(3400.9-1236.4)/2=1082$ Mpc.
$4GM/c^2=4(6.674\times10^{-11})(1.989\times10^{44})/(8.988\times10^{16})=5.91\times10^{17}$ m.
$D_{LS}/(D_LD_S)=1082/(951.1\times1700.5)=6.69\times10^{-4}\ \mathrm{Mpc^{-1}}=2.17\times10^{-26}\ \mathrm{m^{-1}}$.
Hence $\theta_E=\sqrt{5.91\times10^{17}\times2.17\times10^{-26}}=1.13\times10^{-4}$~rad $=23''$.
This is the right size for cluster giant arcs (typical radii $10''$--$30''$); realistic clusters are extended, not point masses, so this is an order-of-magnitude estimate.`}
            />
          }
        />
      </NoteSection>

      <NoteSection
        id="sec:darkenergy"
        kicker="Section 8"
        title="Dark energy and the fate of the universe"
      >
        <Sub id="de-what-we-know" title="What we know" />
        <Prose
          text={String.raw`The supernova Hubble diagram, the CMB (flatness $+$ low $\Om$) and BAO independently require $\OL\approx0.69$. The equation of state is consistent with $w=-1$, i.e.\ a cosmological constant: $w=-1.03\pm0.03$ from Planck+SNe+BAO [R1].
(The DESI collaboration's 2025 BAO results, combined with CMB and supernovae, show a preference at the $\sim3$--$4\sigma$ level for a time-evolving $w$ [R3]; this is not yet settled. Check the latest literature before saying more.)`}
        />

        <Sub
          id="de-vacuum"
          title="The energy density of the vacuum and the “worst prediction in physics”"
        />
        <Eq>{String.raw`\rho_\Lambda c^2=\OL\rhoc c^2=0.685\times8.53\times10^{-27}\times(2.998\times10^8)^2=5.3\times10^{-10}\ \mathrm{J\,m^{-3}}\approx(2.3\ \mathrm{meV})^4 .`}</Eq>
        <Prose
          text={String.raw`A naive quantum-field-theory estimate that sums zero-point energies up to the Planck scale gives a value $\sim10^{120}$ times larger; even with a cut-off at the electroweak scale it is $\sim10^{55}$ too large [R11]. Why the observed value is non-zero but tiny is unsolved.`}
        />

        <Sub id="de-coincidence" title="The coincidence problem" />
        <Prose
          text={String.raw`$\rho_\Lambda$ is constant while $\rho_m\propto a^{-3}$; the two are comparable only around $z\sim0.3$ --- \emph{now}. Why are we observing at precisely this epoch? Anthropic and dynamical (quintessence) explanations exist but none is confirmed.`}
        />

        <Sub id="de-future" title="Future evolution in ΛCDM" />
        <Prose
          text={String.raw`As $a\to\infty$, $H\to H_\infty=H_0\sqrt{\OL}=55.8\kmsMpc$ and the universe approaches de Sitter space with $a\propto e^{H_\infty t}$ (e-folding time $1/H_\infty=17.5$~Gyr, so the scale factor \emph{doubles} every $12$~Gyr).
The event horizon freezes at a proper radius $c/H_\infty=5.4\Gpc$. Gravitationally bound structures (the Local Group, merged into one galaxy) survive; all other galaxies redshift out of view after $\sim10^{11}$ yr.
If $w<-1$ (phantom energy) the universe could end in a \textbf{Big Rip} at a finite time; if $w>-1$ is dynamical and $\ddot a$ changes sign, a \textbf{Big Crunch} is formally possible. Present data prefer the de Sitter future.`}
        />
        <NoteTable
          widths={['44%', '56%']}
          head={[String.raw`\textbf{Scenario}`, String.raw`\textbf{Condition}`]}
          rows={[
            ['Eternal expansion, decelerating forever', String.raw`open or flat, $\Lambda=0$`],
            ['Big Crunch', String.raw`closed with $\Lambda\le0$ (or large negative effective $\Lambda$)`],
            ['Accelerating, approaching de Sitter', String.raw`$\Lambda>0$ ($w=-1$): our best-fit universe`],
            ['Big Rip', String.raw`phantom energy $w<-1$ with $\rho$ growing`],
          ]}
        />
        <WorkedProblem
          number={9}
          title="When did acceleration start, and what was the universe's age then?"
          statement={
            <Prose
              text={String.raw`For flat $\Lambda$CDM with $\Om=0.3$, $\OL=0.7$ and $H_0=70\kmsMpc$: find $z_{\rm acc}$, $a_{\rm acc}$, and the cosmic time when acceleration began.`}
            />
          }
          solution={
            <Prose
              text={String.raw`$\ddot a=0$ when $\rho_m+3P/c^2+\ldots$; equivalently $q=0$: $\Om(1+z)^3/2=\OL\Rightarrow(1+z)^3=2\times0.7/0.3=4.667$, so $1+z=1.671$ and $z_{\rm acc}=0.67$, $a_{\rm acc}=0.598$.
Using the closed form $t=\dfrac{2}{3H_0\sqrt{\OL}}\operatorname{arsinh}\!\Big[\sqrt{\tfrac{\OL}{\Om}}\,a^{3/2}\Big]$: $\sqrt{0.7/0.3}\,(0.598)^{1.5}=1.5275\times0.4624=0.7063$; $\operatorname{arsinh}(0.7063)=0.6556$; $1/H_0=13.97$~Gyr; $\sqrt{\OL}=0.8367$; so
$t=\tfrac23\times13.97/0.8367\times0.6556=7.3$~Gyr, i.e.\ about $53\%$ of the present age ($t_0=\tfrac23\times13.97/0.8367\times\operatorname{arsinh}1.5275=13.5$~Gyr).`}
            />
          }
        />
        <SelfCheck>
          <NoteList
            ordered
            items={[
              String.raw`Show that a universe with only $\Lambda$ has $a\propto e^{Ht}$ with $H=\sqrt{\Lambda c^2/3}$.`,
              String.raw`Explain why SN~Ia data alone cannot separate $\OL$ from $\Om$, and how BAO or CMB lifts the degeneracy.`,
              String.raw`What does $w<-1$ imply about the null energy condition?`,
            ]}
          />
        </SelfCheck>
      </NoteSection>

      <NoteSection
        id="sec:inflation"
        kicker="Section 9"
        title="Inflation and the initial conditions"
      >
        <Sub id="inflation-puzzles" title="Three puzzles of the hot big bang" />
        <SubHead>Horizon problem.</SubHead>
        <Prose
          text={String.raw`The comoving horizon at last scattering is $\eta_*\approx280\Mpc$, and $D_M(z_*)=13.86\Gpc$, so a causally connected patch subtends $\theta=280/13\,864=0.0202$~rad $=1.16^\circ$.
The sky holds $4\pi/(\pi\theta^2)\approx9.4\times10^{3}\sim10^{4}$ such patches, yet all are at the same $T$ to $10^{-5}$.`}
        />
        <SubHead>Flatness problem.</SubHead>
        <Prose
          text={String.raw`$|\Omega-1|=|k|c^2/(aH)^2$ grows as $a^2$ in radiation and $a$ in matter era (because $aH$ \emph{decreases}). Today $|\Omega-1|\lesssim10^{-3}$, so at the Planck time it had to be $\lesssim10^{-60}$.`}
        />
        <SubHead>Monopole/relic problem.</SubHead>
        <Prose
          text={String.raw`GUT-scale phase transitions would have produced abundant magnetic monopoles; none are observed.`}
        />
        <KeyIdea title="Inflation in one sentence">
          <Prose
            text={String.raw`A brief era of accelerated expansion ($\ddot a>0\Leftrightarrow aH$ \emph{increasing}) in the very early universe, driven by a scalar field with $P\approx-\rho c^2$ (quasi-de Sitter, $w\approx-1$), that stretches a tiny causally connected region to a size larger than our observable universe.`}
          />
        </KeyIdea>
        <Derivation title="Why ~60 e-folds">
          <Prose
            text={String.raw`Need $(aH)^{-1}$, the comoving Hubble radius, to shrink enough that today's observable universe was inside it at the start of inflation. If $H$ is constant during inflation, $a$ grows by $e^{N}$ and the comoving Hubble radius shrinks by $e^{-N}$.
Requiring the horizon problem to be solved for $\sim10^{4}$ patches (a factor $\sim10^{2}$ in linear scale at recombination) and flatness to $10^{-60}$ requires $|\Omega-1|\propto e^{-2N}$ to drop by $\gtrsim10^{60}$, i.e.\ $N\gtrsim\tfrac12\ln10^{60}=69$ for \emph{full} tuning at the Planck scale; with a lower reheating temperature the standard requirement reduces to $N\simeq50$--$60$ depending on the energy scale [R12].`}
          />
        </Derivation>

        <Sub id="inflation-predictions" title="Predictions that have been tested" />
        <NoteList
          items={[
            String.raw`\textbf{Flat universe}: $\Ok=0.0007\pm0.0019$ \checkmark.`,
            String.raw`\textbf{Nearly scale-invariant adiabatic Gaussian fluctuations}: $n_s=0.965\pm0.004<1$ (red tilt), $A_s=2.1\times10^{-9}$ \checkmark \,(Planck rules out $n_s=1$ at $>8\sigma$ [R1]).`,
            String.raw`\textbf{Primordial gravitational waves}: tensor-to-scalar ratio $r<0.036$ (95\% C.L.; BICEP/Keck + Planck [R30b]) $\Rightarrow$ inflationary energy scale $V^{1/4}\lesssim1.4\times10^{16}$ GeV; not yet detected.`,
          ]}
        />
        <Prose
          text={String.raw`Originators: Guth (1981) [R31], Linde (1982) [R32], Albrecht \& Steinhardt (1982) [R33]; the slow-roll “new inflation” models resolved the graceful-exit problem of Guth's original model.`}
        />
        <WorkedProblem
          number={10}
          title="Counting causally disconnected patches"
          statement={
            <Prose
              text={String.raw`Using the comoving horizon at decoupling $\eta_*=280$~Mpc and $D_M(z_*)=13.86$~Gpc, how many independent causal patches fill the CMB sky?`}
            />
          }
          solution={
            <Prose
              text={String.raw`The angular radius of a causal patch is $\theta=\eta_*/D_M=0.0202$~rad $=1.16^\circ$. A patch covers $\Omega_p=\pi\theta^2=1.28\times10^{-3}$~sr. The whole sky is $4\pi=12.57$~sr, so $N=12.57/1.28\times10^{-3}\approx9.8\times10^3\approx10^{4}$ patches.
(Using diameter instead of radius changes $N$ by a factor of 4; either way, $\sim10^{3}$--$10^{4}$ patches that could never have exchanged signals --- that is the horizon problem.)`}
            />
          }
        />
        <CoachNote>
          <Prose
            text={String.raw`Students over-memorise inflation formulas. For olympiads you need only: (i) why $\ddot a>0\Leftrightarrow w<-1/3$; (ii) the three problems with one-line numbers; (iii) the observational successes with the numbers above. If a question asks for “the number of e-foldings”, the examiner will give you $a_f/a_i$ or a duration and $H$.`}
          />
        </CoachNote>
      </NoteSection>
    </>
  )
}
