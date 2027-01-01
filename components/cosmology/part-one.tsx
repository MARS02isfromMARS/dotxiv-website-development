import { Eq, P, Prose } from './note-rich-text'
import { DensityChart, ScaleFactorChart, DistanceChart, HubbleResidualChart } from './note-charts'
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

export function CosmologyPartOne() {
  return (
    <>
      <NoteSection id="sec:intro" kicker="Section 0" title="How to use this note (read once)">
        <Prose
          text={String.raw`I have coached olympiad students for a long time, and the same pattern repeats every year.
Students who \emph{memorise} the Friedmann equation lose marks on cosmology.
Students who understand \emph{what each term physically does} --- and who can estimate an answer
to within 20\% in two minutes --- win medals. This note is written for the second kind of student.`}
        />

        <Sub id="what-cosmology-looks-like" title="What cosmology looks like in an olympiad" />
        <Prose
          text={String.raw`Cosmology questions in IOAA-style theory and data-analysis rounds are usually one of five types.
(The official syllabus changes slightly between editions; always check the current syllabus
published by the IOAA organisers, see [R30].)`}
        />
        <NoteTable
          widths={['27%', '40%', '33%']}
          head={[String.raw`\textbf{Question type}`, String.raw`\textbf{What is tested}`, String.raw`\textbf{Where in this note}`]}
          rows={[
            [
              String.raw`Hubble law \& distances`,
              String.raw`$v=H_0d$, redshift, distance ladder, $D_L$, $D_A$, distance modulus`,
              String.raw`\S\ref{sec:expansion}, \S\ref{sec:distances}`,
            ],
            [
              String.raw`Dynamics of expansion`,
              String.raw`Friedmann equations, density parameters, age, $a(t)$`,
              String.raw`\S\ref{sec:friedmann}`,
            ],
            [
              String.raw`Thermal history`,
              String.raw`$T\propto(1+z)$, recombination, Saha, BBN, neutrino decoupling`,
              String.raw`\S\ref{sec:thermal}`,
            ],
            [
              String.raw`CMB \& dark sector`,
              String.raw`blackbody maths, dipole, acoustic peaks, rotation curves, lensing`,
              String.raw`\S\ref{sec:cmb}--\S\ref{sec:darkenergy}`,
            ],
            [
              String.raw`Early universe \& structure`,
              String.raw`horizon/flatness problem, Jeans length, growth of perturbations`,
              String.raw`\S\ref{sec:inflation}, \S\ref{sec:structure}`,
            ],
          ]}
        />

        <Sub id="coaching-rules" title="The coaching rules for this chapter" />
        <NoteList
          ordered
          items={[
            String.raw`\textbf{Know the five numbers.} $H_0\approx 70\kmsMpc$, $\Om\approx0.3$, $\OL\approx0.7$,
$T_0=2.725$~K, $t_0\approx13.8$~Gyr. From these you can rebuild almost everything in an exam.`,
            String.raw`\textbf{Units first.} Half of all lost marks are unit slips between $\kmsMpc$, $\mathrm{s^{-1}}$, Gyr and Mpc.`,
            String.raw`\textbf{Always do a limiting case.} Matter-only, radiation-only, empty, $\Lambda$-only. These have closed-form answers and
let you check a messy integral.`,
            String.raw`\textbf{Say what is observable.} Redshift, flux, angular size, temperature. Distances are \emph{inferred}.`,
            String.raw`\textbf{Time yourself.} A cosmology problem should be set up in 3 minutes. If you are integrating by hand for 10 minutes, you missed a trick.`,
          ]}
        />

        <Sub id="reference-cosmology" title="Reference cosmology used throughout" />
        <Prose
          text={String.raw`Unless a problem gives its own values, I use the Planck 2018 base-$\Lambda$CDM fit [R1]. Rounded values are
what you should memorise; the precise values are what I used for computed tables.`}
        />
        <NoteTable
          id="tab:params"
          number={1}
          caption={
            <P>{String.raw`Planck 2018 base-$\Lambda$CDM parameters (TT,TE,EE+lowE+lensing) [R1]. $h\equiv H_0/(100\kmsMpc)$.`}</P>
          }
          widths={['36%', '14%', '28%', '22%']}
          head={[
            String.raw`\textbf{Quantity}`,
            String.raw`\textbf{Symbol}`,
            String.raw`\textbf{Value}`,
            String.raw`\textbf{Memorise as}`,
          ]}
          rows={[
            ['Hubble constant', String.raw`$H_0$`, String.raw`$67.4\pm0.5\kmsMpc$`, String.raw`$\sim70$`],
            ['Matter density parameter', String.raw`$\Om$`, String.raw`$0.315\pm0.007$`, '0.3'],
            ['Dark-energy density parameter', String.raw`$\OL$`, String.raw`$0.685$`, '0.7'],
            [
              'Baryon density',
              String.raw`$\Ob h^2$`,
              String.raw`$0.0224$ ($\Ob\simeq0.049$)`,
              String.raw`5\%`,
            ],
            [
              'Cold dark matter density',
              String.raw`$\Oc h^2$`,
              String.raw`$0.120$ ($\Oc\simeq0.264$)`,
              String.raw`26\%`,
            ],
            [
              String.raw`Radiation (photons+$\nu$)`,
              String.raw`$\Or$`,
              String.raw`$\approx9.2\times10^{-5}$`,
              String.raw`$10^{-4}$`,
            ],
            ['Curvature (Planck+BAO)', String.raw`$\Ok$`, String.raw`$0.0007\pm0.0019$`, '0'],
            ['CMB temperature today', String.raw`$T_0$`, String.raw`$2.7255\pm0.0006$~K [R8]`, String.raw`2.725~K`],
            ['Age of the universe', String.raw`$t_0$`, String.raw`$13.80\pm0.02$~Gyr`, String.raw`13.8~Gyr`],
            ['Redshift of equality', String.raw`$z_{\mathrm{eq}}$`, String.raw`$\approx3400$`, '3400'],
            ['Redshift of photon decoupling', String.raw`$z_*$`, String.raw`$1090$`, '1100'],
            ['Sound horizon at decoupling (comoving)', String.raw`$r_*$`, String.raw`$144.4$~Mpc`, String.raw`144~Mpc`],
            ['Reionisation redshift (instantaneous)', String.raw`$z_{\mathrm{re}}$`, String.raw`$\approx7.7$`, '8'],
            ['Scalar spectral index', String.raw`$n_s$`, String.raw`$0.965\pm0.004$`, '0.965'],
            ['Fluctuation amplitude', String.raw`$\sigma_8$`, String.raw`$0.81$`, '0.8'],
          ]}
        />
        <CoachNote>
          <Prose
            text={String.raw`The \emph{Hubble tension} is real and you should know it exists: local distance-ladder measurements give
$H_0=73.0\pm1.0\kmsMpc$ [R4], CMB-based inference gives $67.4\pm0.5$ [R1], and tip-of-the-red-giant-branch
studies land in between (about 70) [R5]. Olympiad papers avoid taking sides: they \emph{give you} $H_0$.
Never quote “the” value of $H_0$ without saying which method it comes from.`}
          />
        </CoachNote>
      </NoteSection>

      <NoteSection id="sec:expansion" kicker="Section 1" title="The expanding universe: what we actually observe">
        <Sub id="cosmological-principle" title="The cosmological principle" />
        <Prose
          text={String.raw`On scales above roughly $100\Mpc$ the universe is statistically \textbf{homogeneous} (same everywhere) and
\textbf{isotropic} (same in all directions around us). Isotropy is directly measured by the CMB, which is smooth
to one part in $10^{5}$ once the dipole is removed. Homogeneity is inferred from isotropy plus the Copernican
assumption that we are not special observers.`}
        />
        <KeyIdea>
          <Prose
            text={String.raw`Homogeneity + isotropy force the only possible expansion law to be \textbf{uniform}: $\vec v=H(t)\,\vec d$.
That is why Hubble's law has \emph{no centre}: every observer sees every other galaxy recede with the same law.`}
          />
        </KeyIdea>

        <Sub id="redshift-types" title="Redshift: three different things people confuse" />
        <Eq>{String.raw`1+z\equiv\frac{\lambda_{\mathrm{obs}}}{\lambda_{\mathrm{emit}}}=\frac{a(t_0)}{a(t_{\mathrm{emit}})} .`}</Eq>
        <NoteTable
          widths={['14%', '40%', '46%']}
          head={[String.raw`\textbf{Type}`, String.raw`\textbf{Physical cause}`, String.raw`\textbf{Formula}`]}
          rows={[
            [
              'Doppler',
              'source moves through space',
              String.raw`$1+z=\sqrt{\dfrac{1+\beta}{1-\beta}}$ (radial, special relativity)`,
            ],
            [
              'Gravitational',
              'photon climbs out of a potential well',
              String.raw`$1+z\approx 1+\dfrac{GM}{Rc^2}$ (weak field)`,
            ],
            [
              'Cosmological',
              'space itself expands while the photon travels',
              String.raw`$1+z=a_0/a_{\mathrm{emit}}$`,
            ],
          ]}
        />
        <Prose
          text={String.raw`For small $z$ all three look like $z\approx v/c$, which is why the cosmological case is often (wrongly) taught as a Doppler shift.
The cleanest statement: \emph{the wavelength of a free photon stretches in proportion to the scale factor}.
Photon energy therefore falls as $E\propto1/a$, and a blackbody keeps its \emph{shape} but cools: $T\propto1/a$ (\S\ref{sec:thermal}).`}
        />
        <CommonTrap>
          <Prose
            text={String.raw`Using $v=cz$ at $z\gtrsim0.3$ is wrong, and using the relativistic Doppler formula for “the velocity of a galaxy at $z=2$”
is also not meaningful. For a nearby galaxy ($z\lesssim0.1$) $v\approx cz$ is fine; beyond that, convert redshift
to \emph{distance} through the model of \S\ref{sec:distances}, not to a velocity.`}
          />
        </CommonTrap>

        <Sub id="hubbles-law" title="Hubble’s law" />
        <Eq>{String.raw`v_{\mathrm{rec}}=H_0\,d, \qquad d\approx\frac{cz}{H_0}\;\;(z\ll1).`}</Eq>
        <Prose
          text={String.raw`Historical anchor points that students should be able to quote:
Lema\^itre (1927) first derived and measured the linear relation [R20];
Hubble (1929) published $H_0\approx500\kmsMpc$ [R21] --- almost seven times too large because of miscalibrated
Cepheid distances (Cepheids of two distinct types were mixed, and the Cepheid zero point was off).
The modern value is $\sim70$; the “age problem” of the 1990s (a matter-only universe with large $H_0$ was younger than the
oldest stars) was one of the clues that led to dark energy.`}
        />
        <KeyIdea title="Units you must be fluent in">
          <Eq>{String.raw`\frac1{H_0}=\frac{977.8}{H_0/(\kmsMpc)}\ \mathrm{Gyr}\quad\Rightarrow\quad
1/H_0=13.97\ \mathrm{Gyr}\ (H_0=70),\qquad 14.51\ \mathrm{Gyr}\ (H_0=67.4).`}</Eq>
          <Eq>{String.raw`\frac{c}{H_0}=\frac{2.998\times10^{5}}{H_0/(\kmsMpc)}\Mpc=4.28\Gpc\ (H_0=70),\qquad 4.45\Gpc\ (H_0=67.4).`}</Eq>
          <Prose
            text={String.raw`These two numbers are the \textbf{Hubble time} and the \textbf{Hubble radius}. Every order-of-magnitude cosmology answer starts here.`}
          />
        </KeyIdea>

        <Sub id="distance-ladder" title="The distance ladder (an exam favourite)" />
        <Prose text={String.raw`No single method works from 1~pc to 1~Gpc. Each rung is calibrated by the one below it.`} />
        <NoteTable
          widths={['29%', '23%', '48%']}
          head={[
            String.raw`\textbf{Rung}`,
            String.raw`\textbf{Reach (approx.)}`,
            String.raw`\textbf{Key physics / calibration}`,
          ]}
          rows={[
            [
              'Trigonometric parallax',
              String.raw`up to $\sim10$ kpc (Gaia)`,
              String.raw`$d[\mathrm{pc}]=1/p['']$; geometric, no astrophysics`,
            ],
            [
              'Main-sequence fitting',
              String.raw`$\sim$ tens of kpc`,
              'compare cluster HR diagram with calibrated main sequence',
            ],
            [
              'Cepheids',
              String.raw`$\lesssim 40\Mpc$`,
              String.raw`Leavitt law: period--luminosity; roughly $M_V\approx-2.43(\log_{10}P-1)-4.05$ [R6]`,
            ],
            ['TRGB', String.raw`$\lesssim 20\Mpc$`, String.raw`helium-flash luminosity cut-off, $M_I\approx-4.0$ [R5]`],
            [
              'Tully--Fisher / Faber--Jackson',
              String.raw`$\sim100\Mpc$`,
              String.raw`rotation speed or velocity dispersion $\Rightarrow$ luminosity`,
            ],
            [
              'Type Ia supernovae',
              String.raw`$\gtrsim1\Gpc$`,
              String.raw`standardisable candles, $M_B\approx-19.3$ after Phillips-relation correction [R7]`,
            ],
            [
              'Baryon acoustic oscillations',
              String.raw`$z\sim0.1$--$2$`,
              String.raw`standard \emph{ruler} of comoving length $\approx147\Mpc$ [R2]`,
            ],
          ]}
        />
        <CoachNote>
          <Prose
            text={String.raw`When an olympiad asks “estimate the Hubble constant from this table”, plot $v$ against $d$ and fit a line
\emph{through the origin}. Peculiar velocities (random motions of order $300$--$600\kms$, e.g. the Local Group moves
at about $620\kms$ relative to the CMB) add scatter that is \emph{independent of distance}; so nearby galaxies
(under $\sim 30$~Mpc) are useless for $H_0$ and distant ones are better. State this in your answer --- examiners love it.`}
          />
        </CoachNote>
        <WorkedProblem
          number={1}
          title="Hubble flow and the size of peculiar-velocity errors"
          statement={
            <Prose
              text={String.raw`The Coma cluster has $z=0.0231$. Take $H_0=70\kmsMpc$. (a) Estimate its distance. (b) Its member galaxies have
a velocity dispersion of order $1000\kms$ about the cluster mean. What is the fractional error if you used a
single member galaxy to find the distance?`}
            />
          }
          solution={
            <Prose
              text={String.raw`(a) $cz=0.0231\times2.998\times10^5=6.93\times10^{3}\kms$, so $d=cz/H_0=6.93\times10^{3}/70=98.9\Mpc\approx99\Mpc$.
(Since $z\ll1$ the linear law is accurate to about 1\%.)

(b) A peculiar velocity of $1000\kms$ against $6.93\times10^3\kms$ of Hubble flow gives $\Delta d/d\approx14\%$.
Averaging over hundreds of members reduces this by $\sqrt N$: that is why \emph{cluster} redshifts, not single-galaxy
redshifts, are used for distances.`}
            />
          }
        />

        <Sub id="olbers-paradox" title="Olbers’ paradox in two lines" />
        <Prose
          text={String.raw`In an infinite, static, eternal universe every line of sight ends on a stellar surface, so the night sky should be as bright
as a stellar photosphere ($\sim10^{3}$--$10^{4}$~K). It is not, because the universe has a finite age (light from beyond the horizon has not arrived)
and because redshift reduces the energy of received photons. The finite age dominates; redshift alone would not fix it.`}
        />
        <SelfCheck>
          <NoteList
            ordered
            items={[
              String.raw`Why does a galaxy at $z=3$ \emph{not} have a velocity $v=3c$?`,
              String.raw`Two observers at different galaxies both measure $v=H_0d$. Is one of them at the “centre”? Why not?`,
              String.raw`What is wrong with measuring $H_0$ from a single galaxy at $d=5$ Mpc?`,
            ]}
          />
        </SelfCheck>
      </NoteSection>

      <NoteSection
        id="sec:geometry"
        kicker="Section 2"
        title="Geometry and kinematics of the expanding universe"
      >
        <Sub id="scale-factor-comoving" title="Scale factor, comoving coordinates, Hubble parameter" />
        <Prose
          text={String.raw`Label every galaxy by fixed \textbf{comoving coordinates} $\vec x$. The \textbf{proper distance} at time $t$ is`}
        />
        <Eq>{String.raw`d(t)=a(t)\,\chi,\qquad a(t_0)\equiv1,\qquad H(t)\equiv\frac{\dot a}{a}.`}</Eq>
        <Prose
          text={String.raw`Then $\dot d=\dot a\chi=H\,d$ \emph{is} Hubble's law. Quantities that stay constant for comoving observers (no peculiar motion):
$\chi$, and the number of galaxies in a comoving volume. Quantities that scale: proper lengths $\propto a$,
wavelengths $\propto a$, number density $n\propto a^{-3}$.`}
        />

        <Sub id="robertson-walker" title="The Robertson–Walker metric" />
        <Eq>{String.raw`\dd s^2=-c^2\dd t^2+a^2(t)\Big[\dd\chi^2+S_k^2(\chi)\,\dd\Omega^2\Big],\qquad
S_k(\chi)=\begin{cases}\sin\chi&k=+1\ (\text{closed})\\ \chi&k=0\ (\text{flat})\\ \sinh\chi&k=-1\ (\text{open})\end{cases}`}</Eq>
        <Prose
          text={String.raw`where $\chi$ here is a dimensionless comoving angle, and curvature radius today is $R_{\mathrm{curv}}=a_0$ (a length).
Light travels on null paths $\dd s=0$: $c\,\dd t=a\,\dd\chi$ (radial). That single relation is the root of every horizon and distance formula.`}
        />

        <Sub id="horizons" title="Horizons — three different “edges”, constantly confused" />
        <NoteTable
          widths={['30%', '36%', '34%']}
          head={[
            String.raw`\textbf{Name}`,
            String.raw`\textbf{Definition}`,
            String.raw`\textbf{Value today (Planck 2018)}`,
          ]}
          rows={[
            ['Hubble radius', String.raw`$R_H=c/H$`, String.raw`$4.45\Gpc$ ($=14.5$ Gly)`],
            [
              'Particle horizon (comoving)',
              String.raw`$\displaystyle\chi_p=\int_0^{t_0}\frac{c\,\dd t}{a}$`,
              String.raw`$\approx14.2\Gpc\approx46$ Gly`,
            ],
            [
              'Event horizon (comoving)',
              String.raw`$\displaystyle\chi_e=\int_{t_0}^{\infty}\frac{c\,\dd t}{a}$`,
              String.raw`$\approx5.1\Gpc\approx16.6$ Gly`,
            ],
          ]}
        />
        <Prose
          text={String.raw`The \textbf{particle horizon} is the boundary of the observable universe: the farthest comoving distance from which a signal could have reached us since $t=0$.
The \textbf{event horizon} is the comoving distance beyond which an event happening \emph{now} can never be seen by us, because the accelerating expansion
(\S\ref{sec:darkenergy}) carries it away. The \textbf{Hubble radius} is simply where $H\,d=c$; it is neither of the other two (see [R10] for a careful discussion).`}
        />
        <CommonTrap>
          <Prose
            text={String.raw`“The observable universe has radius 13.8 billion light-years” is wrong. Light has travelled 13.8~Gyr, but the source has since moved away. The comoving radius is
$\approx46$~Gly because the universe expanded while the light travelled. Likewise, galaxies beyond $z\approx1.5$ today recede faster than $c$ (their proper distance
exceeds $c/H_0$) --- this does not violate relativity (no local object overtakes light) and we \emph{can} still see them, because $H$ was larger in the past.`}
          />
        </CommonTrap>

        <Sub id="redshift-clock-ruler" title="Redshift as a clock and as a ruler" />
        <Prose
          text={String.raw`Because $T\propto1/a$ and $1+z=1/a$, redshift is a monotonic label for cosmic time. Planck 2018 gives the following ages (computed numerically, $\Lambda$CDM):`}
        />
        <NoteTable
          widths={['10%', '22%', '22%', '22%', '24%']}
          alignment={['right', 'left', 'left', 'left', 'left']}
          head={[
            String.raw`$z$`,
            'Age of universe',
            'Look-back time',
            String.raw`$T_{\mathrm{CMB}}(z)$`,
            'Event',
          ]}
          rows={[
            ['0', '13.79 Gyr', '0', '2.73 K', 'now'],
            ['0.4', String.raw`$\approx9.2$ Gyr`, String.raw`$\approx4.6$ Gyr`, '3.8 K', 'Sun forms (age of Solar System 4.6 Gyr)'],
            [
              '1',
              '5.84 Gyr',
              '7.95 Gyr',
              '5.45 K',
              String.raw`peak of cosmic star formation is at $z\sim2$`,
            ],
            ['2', '3.27 Gyr', '10.52 Gyr', '8.18 K', ''],
            ['6', '0.93 Gyr', '12.86 Gyr', '19.1 K', 'end of reionisation'],
            ['10', '0.47 Gyr', '13.32 Gyr', '30.0 K', ''],
            ['20', '0.18 Gyr', '13.61 Gyr', '57.2 K', 'first stars (cosmic dawn)'],
            ['1090', '0.371 Myr', '---', '2970 K', 'CMB released'],
          ]}
        />
        <SelfCheck>
          <NoteList
            ordered
            items={[
              String.raw`Show that the comoving distance covered by a light ray in time $\dd t$ is $c\,\dd t/a$.`,
              String.raw`A galaxy of proper size $10$ kpc today: what was its proper size at $z=1$? Is that the same as its \emph{angular} size? (Hint: \S\ref{sec:distances}.)`,
              String.raw`Why does the event horizon \emph{not} exist in a decelerating universe that expands forever?`,
            ]}
          />
        </SelfCheck>
      </NoteSection>

      <NoteSection id="sec:friedmann" kicker="Section 3" title="Dynamics: the Friedmann equations">
        <Sub id="newtonian-derivation" title="Newtonian derivation (the one to do in an exam)" />
        <Derivation title="Friedmann equation from energy conservation">
          <Prose
            text={String.raw`Take a test particle of mass $m$ on the surface of a uniform sphere of radius $R=a\chi$ and density $\rho$, mass $M=\tfrac43\pi R^3\rho$.
Energy conservation for the shell (the sphere outside does not matter by Newton's shell theorem):`}
          />
          <Eq>{String.raw`\tfrac12m\dot R^2-\frac{GMm}{R}=E.`}</Eq>
          <Prose text={String.raw`Divide by $\tfrac12m\chi^2$ and substitute $M$:`} />
          <Eq>{String.raw`\Big(\frac{\dot a}{a}\Big)^2=\frac{8\pi G}{3}\rho+\frac{2E}{m\chi^2a^2}\equiv\frac{8\pi G}{3}\rho-\frac{kc^2}{a^2}.`}</Eq>
          <Prose
            text={String.raw`This is the \textbf{first Friedmann equation}. General relativity gives the identical form; the differences are only that $\rho$ includes
\emph{all} energy ($\rho c^2$), and that $k$ is geometric curvature, not an energy constant. A cosmological constant adds a term $\Lambda c^2/3$:`}
          />
          <Eq>{String.raw`\boxed{H^2=\frac{8\pi G}{3}\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}{3}}`}</Eq>
        </Derivation>

        <Sub id="fluid-acceleration" title="Fluid and acceleration equations" />
        <Prose
          text={String.raw`For a fluid of energy density $\rho c^2$ and pressure $P$, the first law $\dd E+P\,\dd V=0$ with $E=\rho c^2V$, $V\propto a^3$ gives`}
        />
        <Eq>{String.raw`\dot\rho+3H\Big(\rho+\frac{P}{c^2}\Big)=0.`}</Eq>
        <Prose
          text={String.raw`With an equation of state $P=w\rho c^2$ this integrates to $\rho\propto a^{-3(1+w)}$. Combined with the first Friedmann equation:`}
        />
        <Eq>{String.raw`\frac{\ddot a}{a}=-\frac{4\pi G}{3}\Big(\rho+\frac{3P}{c^2}\Big)+\frac{\Lambda c^2}{3}.`}</Eq>
        <KeyIdea title="Acceleration needs negative pressure">
          <Prose
            text={String.raw`The universe accelerates ($\ddot a>0$) if and only if $\rho+3P/c^2<0$, i.e.\ $w<-1/3$ for a single fluid. Ordinary matter ($w=0$) and radiation ($w=1/3$) always decelerate.`}
          />
        </KeyIdea>
        <NoteTable
          widths={['24%', '8%', '14%', '26%', '28%']}
          head={[
            String.raw`\textbf{Component}`,
            String.raw`$w$`,
            String.raw`$\rho(a)$`,
            String.raw`$a(t)$ (flat, single component)`,
            String.raw`\textbf{Physical reason}`,
          ]}
          rows={[
            ['Non-relativistic matter', '0', String.raw`$\propto a^{-3}$`, String.raw`$\propto t^{2/3}$`, 'dilution of number density'],
            ['Radiation', '1/3', String.raw`$\propto a^{-4}$`, String.raw`$\propto t^{1/2}$`, 'dilution + redshift of each photon'],
            ['Curvature (effective)', String.raw`$-1/3$`, String.raw`$\propto a^{-2}$`, String.raw`$\propto t$`, 'geometric'],
            ['Cosmological constant', '-1', 'constant', String.raw`$\propto e^{H t}$`, 'energy of empty space'],
          ]}
        />

        <Sub id="critical-density" title="Critical density and density parameters" />
        <Prose text={String.raw`The flat universe ($k=0$, $\Lambda=0$) has`} />
        <Eq>{String.raw`\rhoc=\frac{3H^2}{8\pi G},\qquad
\rhoc(H_0)=1.878\times10^{-26}\,h^2\ \mathrm{kg\,m^{-3}}=2.775\times10^{11}\,h^2\ \Msun\,\mathrm{Mpc^{-3}}.`}</Eq>
        <Prose
          text={String.raw`For $h=0.674$: $\rhoc=8.53\times10^{-27}\ \mathrm{kg\,m^{-3}}\approx5.1$ proton masses per cubic metre.
Define $\Omega_i\equiv\rho_i/\rhoc$ at $t_0$ and $\Ok\equiv-kc^2/(H_0^2a_0^2)$. Then`}
        />
        <Eq>{String.raw`\Om+\Or+\OL+\Ok=1 .`}</Eq>
        <KeyIdea title="The master equation of low-redshift cosmology">
          <Eq>{String.raw`\boxed{E^2(z)\equiv\frac{H^2(z)}{H_0^2}=\Or(1+z)^4+\Om(1+z)^3+\Ok(1+z)^2+\OL}`}</Eq>
        </KeyIdea>
        <Prose
          text={String.raw`Every distance, age and volume in cosmology is an integral over $1/E(z)$. Learn to read this equation: at which $z$ does each term dominate?`}
        />
        <NoteFigure
          number={1}
          caption={
            <P>{String.raw`Densities of the three dominant components versus scale factor, in units of today's critical density, for $\Om=0.315$, $\Or=9.2\times10^{-5}$, $\OL=0.685$.
Radiation dominates for $a<2.9\times10^{-4}$, matter between that and $a\approx0.77$, and the cosmological constant afterwards.
Because the curves are straight lines in a log--log plot, the exponents ($-4,-3,0$) are directly the slopes.`}</P>
          }
        >
          <DensityChart />
        </NoteFigure>

        <Sub id="closed-form-solutions" title="Closed-form solutions you must know" />
        <SubHead>Matter only, flat (Einstein–de Sitter).</SubHead>
        <Eq>{String.raw`a(t)=\Big(\tfrac32H_0t\Big)^{2/3},\qquad t_0=\frac{2}{3H_0},\qquad t(z)=\frac{2}{3H_0}(1+z)^{-3/2}.`}</Eq>
        <Prose
          text={String.raw`For $H_0=70\kmsMpc$: $t_0=9.31$~Gyr --- younger than the oldest globular clusters ($\sim12$--13~Gyr). That contradiction (the age problem) is the historical motivation for $\Lambda$.`}
        />
        <SubHead>Radiation only, flat.</SubHead>
        <Prose text={String.raw`$a\propto t^{1/2}$, $H=1/(2t)$. In the radiation era the time--temperature relation is`} />
        <Eq>{String.raw`t\approx2.42\,g_*^{-1/2}\Big(\frac{1\ \mathrm{MeV}}{kT}\Big)^2\ \mathrm{s},`}</Eq>
        <Prose
          text={String.raw`with $g_*=10.75$ at $kT\sim1$~MeV (photons, $e^\pm$, three neutrino species) so $t\approx0.74$~s at $1$~MeV; after $e^\pm$ annihilation $g_*\to3.36$ and $t\approx1.3\,(\mathrm{MeV}/kT)^2$~s [R12].`}
        />
        <SubHead>Flat ΛCDM (matter + Λ), the workhorse.</SubHead>
        <Eq>{String.raw`a(t)=\Big(\frac{\Om}{\OL}\Big)^{1/3}\sinh^{2/3}\!\Big(\tfrac32\sqrt{\OL}\,H_0t\Big),\qquad
t_0=\frac{2}{3H_0\sqrt{\OL}}\,\operatorname{arsinh}\!\sqrt{\frac{\OL}{\Om}} .`}</Eq>
        <Prose
          text={String.raw`Check with Planck numbers: $1/H_0=14.51$~Gyr, $\sqrt{\OL}=0.8277$, $\operatorname{arsinh}\sqrt{0.685/0.315}=\operatorname{arsinh}1.4747=1.181$, so
$t_0=\tfrac23(14.51/0.8277)(1.181)=13.8$~Gyr \checkmark.`}
        />
        <SubHead>High-redshift shortcut (very useful).</SubHead>
        <Prose text={String.raw`When $z\gg1$ but still after equality, $\Om(1+z)^3$ dominates $E^2$, so`} />
        <Eq>{String.raw`t(z)\approx\frac{2}{3H_0\sqrt{\Om}}(1+z)^{-3/2}.`}</Eq>
        <Prose
          text={String.raw`At $z=10$: $\frac{2}{3}(14.51\ \mathrm{Gyr})/\sqrt{0.315}\times11^{-3/2}=0.472$~Gyr, versus $0.470$~Gyr from the exact integral. Using the naive $(1+z)^{-3/2}t_{\mathrm{EdS}}$
without the $\sqrt{\Om}$ factor gives $0.265$~Gyr --- a classic exam error.`}
        />
        <NoteFigure
          number={2}
          caption={
            <P>{String.raw`Scale factor versus cosmic time, from numerical integration of the Friedmann equation with Planck 2018 parameters ($h=0.674$).
The curve is concave up for $t\gtrsim7.7$~Gyr: the expansion began to accelerate at $z\approx0.63$. A matter-only universe with the same $H_0$ would be only $9.7$~Gyr old today.`}</P>
          }
        >
          <ScaleFactorChart />
        </NoteFigure>

        <Sub id="deceleration-parameter" title="Deceleration parameter and transition redshifts" />
        <Eq>{String.raw`q\equiv-\frac{\ddot a\,a}{\dot a^2}=\frac12\sum_i\Omega_i(z)\,(1+3w_i),\qquad
q_0\simeq\frac{\Om}{2}-\OL=-0.53\ \text{(Planck)}.`}</Eq>
        <NoteList
          items={[
            String.raw`\textbf{Acceleration begins} when $\ddot a=0$: $(1+z_{\mathrm{acc}})^3=2\OL/\Om\;\Rightarrow\;z_{\mathrm{acc}}=0.63$ (for $\Om=0.315$). For $\Om=0.3$ this is $0.67$.`,
            String.raw`\textbf{$\Lambda$--matter equality}: $(1+z_{m\Lambda})^3=\OL/\Om\;\Rightarrow\;z_{m\Lambda}=0.30$. (Acceleration begins \emph{before} $\Lambda$ equals matter, because the matter pressure term is only half as effective.)`,
            String.raw`\textbf{Matter--radiation equality}: $1+z_{\mathrm{eq}}=\Om/\Or\approx3400$, i.e.\ $T=9.3\times10^3$~K ($kT=0.80$ eV), at $t\approx5\times10^4$ yr.`,
          ]}
        />

        <Sub id="curvature-flatness" title="Curvature, flatness and the geometry of the universe" />
        <Prose
          text={String.raw`The sign of $\Ok$ decides the global geometry: $\Ok<0$ (i.e.\ $\Om+\OL>1$) closed (sphere), $\Ok=0$ flat, $\Ok>0$ open (saddle).
Observationally $\Ok=0.0007\pm0.0019$ [R1]: flat to better than $0.3\%$. A triangle drawn on the CMB sky has angles summing to $180^\circ$.`}
        />
        <CoachNote>
          <Prose
            text={String.raw`Olympiad trick: when a problem says “the universe is flat” you should immediately write $\Om+\OL=1$ (neglect $\Or$ at low $z$) and your integrals collapse to one parameter.
If the problem gives you $\Om$ and says nothing about $\Lambda$, ask whether it intends \emph{open} ($\Ok=1-\Om$) or \emph{flat with $\Lambda$}. The answer changes by tens of per cent.`}
          />
        </CoachNote>
        <WorkedProblem
          number={2}
          title="Critical density and the mass in a sphere"
          statement={
            <Prose
              text={String.raw`(a) Find $\rhoc$ for $H_0=70\kmsMpc$, in $\mathrm{kg\,m^{-3}}$ and in protons per cubic metre. (b) How much \emph{total} matter ($\Om=0.3$) lies in a sphere of radius $1\Mpc$ in the mean universe?`}
            />
          }
          solution={
            <Prose
              text={String.raw`(a) $H_0=70\kmsMpc=70\times10^3/(3.0857\times10^{22})=2.268\times10^{-18}\ \mathrm{s^{-1}}$. So
$\rhoc=\dfrac{3H_0^2}{8\pi G}=\dfrac{3(2.268\times10^{-18})^2}{8\pi(6.674\times10^{-11})}=9.20\times10^{-27}\ \mathrm{kg\,m^{-3}}$,
which is $9.20\times10^{-27}/1.673\times10^{-27}=5.5$ protons per $\mathrm{m^3}$.

(b) Using $\rhoc=2.775\times10^{11}h^2\ \Msun\,\mathrm{Mpc^{-3}}=1.36\times10^{11}\ \Msun\,\mathrm{Mpc^{-3}}$ (for $h=0.7$): $M_{\mathrm{crit}}(1\Mpc)=\tfrac43\pi(1)^3(1.36\times10^{11})=5.7\times10^{11}\Msun$.
Matter is $30\%$ of this: $\approx1.7\times10^{11}\Msun$ --- of order one Milky-Way \emph{stellar} mass. That is the cosmic mean; galaxies sit at overdensities of $\sim10^{2}$--$10^{6}$.`}
            />
          }
        />
        <SelfCheck>
          <NoteList
            ordered
            items={[
              String.raw`Derive $a\propto t^{2/3}$ for matter from $H^2\propto a^{-3}$.`,
              String.raw`For $\Om=0.3,\OL=0.7$, at what redshift does $\Lambda$ equal matter in energy density? (Answer: $z=0.33$.)`,
              String.raw`Why must $\rho_\Lambda$ be constant if $w=-1$ (use the fluid equation)?`,
            ]}
          />
        </SelfCheck>
      </NoteSection>

      <NoteSection id="sec:distances" kicker="Section 4" title="Distances and observables">
        <Sub id="four-distances" title="Four distances, one geometry" />
        <Prose text={String.raw`Define $c/H_0\equiv D_H$ (Hubble distance). For a flat universe ($\Ok=0$):`} />
        <Eq>{String.raw`D_C(z)=D_H\int_0^z\frac{\dd z'}{E(z')},\qquad
D_M=D_C,\qquad
D_A=\frac{D_M}{1+z},\qquad
D_L=(1+z)D_M .`}</Eq>
        <Prose
          text={String.raw`For non-flat models $D_M=D_H\,\frac{1}{\sqrt{|\Ok|}}\,\mathrm{sinn}\!\big(\sqrt{|\Ok|}\,D_C/D_H\big)$ with $\sinh$ for $\Ok>0$ and $\sin$ for $\Ok<0$ [R9].`}
        />
        <NoteTable
          widths={['22%', '35%', '43%']}
          head={[
            String.raw`\textbf{Distance}`,
            String.raw`\textbf{Defined by}`,
            String.raw`\textbf{Use when you know...}`,
          ]}
          rows={[
            [
              String.raw`Comoving $D_C$`,
              String.raw`distance between today's positions`,
              'volumes, BAO scale, horizons',
            ],
            [
              String.raw`Angular-diameter $D_A$`,
              String.raw`$\theta=\ell_{\mathrm{proper}}/D_A$`,
              'size of a galaxy, cluster or sound horizon',
            ],
            [
              String.raw`Luminosity $D_L$`,
              String.raw`$F=L/(4\pi D_L^2)$`,
              'flux of a supernova, quasar, GRB',
            ],
            [
              'Light-travel (look-back)',
              String.raw`$c\,t_{\mathrm{lb}}$`,
              '“how long ago was the light emitted?”',
            ],
          ]}
        />
        <Prose
          text={String.raw`They are related by the \textbf{Etherington reciprocity}: $D_L=(1+z)^2D_A$.`}
        />

        <Sub id="distance-table" title="Table you can sanity-check with" />
        <Prose
          text={String.raw`Computed numerically for Planck 2018 ($H_0=67.4$, flat, $\Om=0.315$). Distance modulus $\mu=5\log_{10}(D_L/10\ \mathrm{pc})$.`}
        />
        <NoteTable
          id="tab:dist"
          number={2}
          caption={
            <P>{String.raw`Distances for the reference cosmology ($D_H=4.448\Gpc$, $1/H_0=14.51$~Gyr).`}</P>
          }
          widths={['9%', '11%', '16%', '16%', '18%', '13%', '17%']}
          alignment={['right', 'right', 'right', 'right', 'right', 'right', 'right']}
          head={[
            String.raw`$z$`,
            String.raw`$E(z)$`,
            String.raw`$D_C$ (Mpc)`,
            String.raw`$D_A$ (Mpc)`,
            String.raw`$D_L$ (Mpc)`,
            String.raw`$\mu$ (mag)`,
            'Look-back (Gyr)',
          ]}
          rows={[
            ['0.01', '1.005', '44.4', '43.9', '44.8', '33.26', '0.14'],
            ['0.1', '1.051', '434', '395', '477', '38.39', '1.35'],
            ['0.3', '1.174', '1236', '951', '1607', '41.03', '3.54'],
            ['0.5', '1.322', '1951', '1301', '2927', '42.33', '5.21'],
            ['1', '1.791', '3401', '1700', '6802', '44.16', '7.95'],
            ['2', '3.033', '5311', '1770', '15934', '46.01', '10.52'],
            ['3', '4.568', '6505', '1626', '26018', '47.08', '11.65'],
            ['5', '8.297', '7944', '1324', '47661', '48.39', '12.62'],
            ['10', '20.53', '9629', '875', '105922', '50.12', '13.32'],
            ['1090', '23222', '13864', '12.7', String.raw`$1.5\times10^{7}$`, '60.90', '13.79'],
          ]}
        />
        <NoteFigure
          number={3}
          caption={
            <P>{String.raw`$D_C$ keeps growing and saturates at the particle horizon ($14.2$~Gpc as $z\to\infty$). $D_A$ \emph{peaks} at $z\approx1.6$ ($\approx1.78$~Gpc)
and then \emph{decreases}: beyond that redshift, objects of fixed proper size look \emph{larger} on the sky. Values from numerical integration, Planck 2018.
$D_L$ is off-scale ($D_L(z{=}10)=106$~Gpc).`}</P>
          }
        >
          <DistanceChart />
        </NoteFigure>

        <Sub id="low-z-expansion" title="Low-redshift expansion (a very practical exam formula)" />
        <Prose text={String.raw`Expanding $E(z)$ for $z\ll1$:`} />
        <Eq>{String.raw`D_L\simeq\frac{cz}{H_0}\Big[1+\frac{1-q_0}{2}\,z+O(z^2)\Big].`}</Eq>
        <Prose
          text={String.raw`For $z=0.1$ and $q_0=-0.53$: $D_L=444.8\times(1+0.7650\times0.1)\ldots$; more precisely $(1-q_0)/2=0.765$, so $D_L=444.8\times1.0765=478.8$~Mpc versus the exact $477.5$~Mpc ($0.3\%$ off).
The linear law $D=cz/H_0$ gives $444.8$~Mpc, $7\%$ too small --- a $0.15$~mag error in $\mu$.`}
        />

        <Sub
          id="standard-candles"
          title="Standard candles: supernovae and the discovery of dark energy"
        />
        <Prose
          text={String.raw`A Type Ia supernova (thermonuclear explosion of a carbon--oxygen white dwarf near the Chandrasekhar mass, $\simeq1.4\Msun$) peaks at $M_B\approx-19.3$.
Its peak luminosity correlates with the decline rate of its light curve (Phillips 1993 [R7]): slower decliners are brighter, and after correction the scatter drops to $\sim0.12$~mag.
Observed apparent magnitude and distance modulus: $m-M=5\log_{10}(D_L/10\ \mathrm{pc})$.`}
        />
        <Prose
          text={String.raw`In 1998--99 two teams (Riess et al.\ [R14]; Perlmutter et al.\ [R15]) found that $z\sim0.5$ supernovae are \emph{fainter} than expected in a decelerating universe.
Figure~\ref{fig:hubble} shows why: the discriminating signal is a few tenths of a magnitude.`}
        />
        <NoteFigure
          id="fig:hubble"
          number={4}
          caption={
            <P>{String.raw`Model Hubble-diagram residuals, computed for $h=0.674$ (no data points plotted). Positive means \emph{fainter}. A decelerating matter-only universe predicts
supernovae at $z=0.5$ that are $0.28$~mag \emph{brighter} than an empty universe; $\Lambda$CDM predicts them $0.11$~mag \emph{fainter}. The 1998 observations followed the $\Lambda$CDM curve.`}</P>
          }
        >
          <HubbleResidualChart />
        </NoteFigure>
        <WorkedProblem
          number={3}
          title="Apparent magnitude of a z = 0.5 supernova"
          statement={
            <Prose
              text={String.raw`Take $M_B=-19.3$ and the reference cosmology. (a) Predict the peak apparent magnitude of a Type Ia at $z=0.5$. (b) By what flux factor does an Einstein--de Sitter universe get it wrong?`}
            />
          }
          solution={
            <Prose
              text={String.raw`(a) From Table~\ref{tab:dist}, $\mu(0.5)=42.33$, so $m=M+\mu=-19.3+42.33=23.03$ --- right at the limit of 1990s HST/Keck photometry, which is why those campaigns could just reach $z\sim0.5$.

(b) EdS gives $\mu=41.94$, i.e.\ $0.39$ mag \emph{smaller} than $\Lambda$CDM. A flux ratio $10^{0.4\times0.39}=1.43$: EdS predicts supernovae $\approx43\%$ brighter than observed.`}
            />
          }
        />
        <WorkedProblem
          number={4}
          title="Angular size at high redshift"
          statement={
            <Prose
              text={String.raw`A galaxy of proper diameter $10$ kpc sits at $z=2$. What angle does it subtend? Compare with a galaxy of the same size at $z=0.5$.`}
            />
          }
          solution={
            <Prose
              text={String.raw`$D_A(z{=}2)=1770\Mpc$, so $\theta=10\ \mathrm{kpc}/1.770\times10^{6}\ \mathrm{kpc}=5.65\times10^{-6}$~rad $=1.17''$.
At $z=0.5$, $D_A=1301\Mpc$ and $\theta=1.59''$. A galaxy twice as far in redshift is only $27\%$ smaller on the sky --- the “angular-size--redshift” curve is almost flat from $z\sim1$ to $z\sim5$ (Figure above),
which is why very distant galaxies are barely resolved even by HST and JWST.`}
            />
          }
        />

        <Sub id="surface-brightness" title="Surface brightness dimming and time dilation" />
        <Prose
          text={String.raw`The \textbf{Tolman test}: bolometric surface brightness scales as $(1+z)^{-4}$ (two powers from photon energy and arrival rate, two from the angular-size effect), independently of $\Lambda$.
Supernova light curves are time-stretched by $(1+z)$ [R16], confirming that the redshift is a true expansion effect and not “tired light”.`}
        />
        <SelfCheck>
          <NoteList
            ordered
            items={[
              String.raw`Prove $D_L=(1+z)^2D_A$ using $F=L/(4\pi D_L^2)$ and $\theta=\ell/D_A$ in a flat universe.`,
              String.raw`Which distance enters the flux of a quasar? Which enters the apparent size of a cluster? Which gives the volume of a survey shell?`,
              String.raw`Why is $\mu$ at $z=1$ not simply $5\log_{10}(cz/H_0)+25$?`,
            ]}
          />
        </SelfCheck>
      </NoteSection>
    </>
  )
}
