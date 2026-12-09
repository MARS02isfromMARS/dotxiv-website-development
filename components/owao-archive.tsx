import { ArrowUpRight } from 'lucide-react'

const archive = [
  {
    year: '2025',
    rounds: [
      { name: 'Theoretical round', links: [
        { label: 'Problems', href: 'https://my.sirius.online/content/OWAO_2025_Theoretical_Problems.pdf' },
        { label: 'Solutions', href: 'https://my.sirius.online/content/OWAO_2025_Theoretical_Solutions.pdf' },
      ] },
      { name: 'Practical round', links: [
        { label: 'Problems', href: 'https://my.sirius.online/content/OWAO_2025_Practical_Problems.pdf' },
        { label: 'Solutions', href: 'https://my.sirius.online/content/OWAO_2025_Practical_Solutions.pdf' },
      ] },
    ],
  },
  {
    year: '2024',
    rounds: [
      { name: 'Theoretical round', links: [
        { label: 'Problems', href: 'https://my.sirius.online/content/OWAO_2024_Theoretical_Round_Problems.pdf' },
        { label: 'Solutions', href: 'https://my.sirius.online/content/OWAO_2024_Theoretical_Round_Solutions.pdf' },
      ] },
      { name: 'Practical round', links: [
        { label: 'Problems', href: 'https://my.sirius.online/content/OWAO_2024_Practical_Round_Problems.pdf' },
        { label: 'Solutions', href: 'https://my.sirius.online/content/OWAO_2024_Practical_Round_Solutions.pdf' },
        { label: 'Task files', href: 'https://nextcloud-storage.talantiuspeh.ru/index.php/s/MsisfRBcLEpGWbF' },
      ] },
      { name: 'Observation round', links: [
        { label: 'Problems and solutions', href: 'https://uts.astroedu.ru/mod/quiz/view.php?id=2518' },
      ] },
      { name: 'Express round', links: [
        { label: 'Problems and solutions', href: 'https://uts.astroedu.ru/mod/quiz/view.php?id=2516' },
      ] },
    ],
  },
  {
    year: '2023',
    rounds: [
      { name: 'Theoretical round', links: [
        { label: 'Problems', href: 'https://my.sirius.online/content/OWAO_2023_Theoretical_Round_Problems.pdf' },
        { label: 'Solutions', href: 'https://my.sirius.online/content/OWAO_2023_Theoretical_Round_Solutions.pdf' },
      ] },
      { name: 'Practical round', links: [
        { label: 'Problems', href: 'https://my.sirius.online/content/OWAO_2023_Practical_Round_Problems.pdf' },
        { label: 'Solutions', href: 'https://my.sirius.online/content/OWAO_2023_Practical_Round_Solutions.pdf' },
        { label: 'Task files', href: 'https://disk.yandex.ru/d/BixqG6Uiyq7cUg' },
      ] },
      { name: 'Express and observation rounds', links: [
        { label: 'Problems and solutions', href: 'https://edu.sirius.online/#/contests_page/owao' },
      ] },
    ],
  },
  {
    year: '2022',
    rounds: [
      { name: 'Theoretical round', links: [
        { label: 'Problems', href: 'https://my.sirius.online/content/OWAO_2022_Theoretical_Round_Problems.pdf' },
        { label: 'Solutions', href: 'https://my.sirius.online/content/OWAO_2022_Theoretical_Round_Solutions.pdf' },
      ] },
      { name: 'Practical round', links: [
        { label: 'Problems', href: 'https://my.sirius.online/content/OWAO_2022_Practical_Round_Problems.pdf' },
        { label: 'Solutions', href: 'https://my.sirius.online/content/OWAO_2022_Practical_Round_Solutions.pdf' },
        { label: 'Task files', href: 'https://disk.yandex.ru/d/5RiwhWJKrFQY8A' },
      ] },
    ],
  },
]

export function OwaoArchive() {
  return <section className="archive-owao" id="owao" aria-labelledby="owao-title">
    <div className="archive-directory-heading">
      <div><p className="eyebrow"><span className="eyebrow-dot" aria-hidden="true" />Original OWAO resources</p><h2 id="owao-title">The OWAO archive.</h2></div>
      <p>Open World Astronomy Olympiad papers and solutions, organized by year and round. Some external files or online rounds may require verification or an account.</p>
    </div>
    <div className="archive-owao-grid">{archive.map(({ year, rounds }) => <article className="archive-owao-year" key={year}>
      <h3>{year}</h3>
      {rounds.map(({ name, links }) => <div className="archive-owao-round" key={name}>
        <h4>{name}</h4>
        <div>{links.map(({ label, href }) => <a key={href} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${year} ${name}: ${label}`}>{label}<ArrowUpRight size={14} aria-hidden="true" /></a>)}</div>
      </div>)}
    </article>)}</div>
    <p className="archive-owao-note">Curated by DotXiv. Papers and solutions belong to their respective authors.</p>
  </section>
}
