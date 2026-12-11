export const competitions = {
  ioaa: { name: 'International Olympiad on Astronomy and Astrophysics', short: 'IOAA', description: 'International', flag: '', introduction: 'The International Olympiad on Astronomy and Astrophysics brings secondary-school students from around the world together to solve theoretical, observational, and data-analysis problems.' },
  owao: { name: 'Open World Astronomy Olympiad', short: 'OWAO', description: 'International', flag: '', introduction: 'The Open World Astronomy Olympiad is an international competition that challenges students with problems in astronomy and astrophysics.' },
  iao: { name: 'International Astronomy Olympiad', short: 'IAO', description: 'International', flag: '', introduction: 'The International Astronomy Olympiad is an international competition for school students, with problems exploring astronomy and the night sky.' },
  inao: { name: 'Indian National Astronomy Olympiad', short: 'INAO', description: 'India', flag: '🇮🇳', introduction: 'The Indian National Astronomy Olympiad is part of India’s astronomy olympiad programme, challenging students in astronomy, astrophysics, and related physics.' },
  bdoaa: { name: 'Bangladesh Olympiad on Astronomy and Astrophysics', short: 'BDOAA', description: 'Bangladesh', flag: '🇧🇩', introduction: 'The Bangladesh Olympiad on Astronomy and Astrophysics encourages students to explore the universe through astronomy and astrophysics problem-solving.' },
  caao: { name: 'Canadian Astronomy and Astrophysics Olympiad', short: 'CAAO', description: 'Canada', flag: '🇨🇦', introduction: 'The Canadian Astronomy and Astrophysics Olympiad challenges students in astronomy and astrophysics and supports Canada’s international olympiad programme.' },
  usaao: { name: 'USA Astronomy and Astrophysics Olympiad', short: 'USAAAO', description: 'United States', flag: '🇺🇸', introduction: 'The USA Astronomy and Astrophysics Olympiad brings astronomy and astrophysics challenges to students across the United States.' },
  baao: { name: 'British Astronomy and Astrophysics Olympiad', short: 'BAAO', description: 'United Kingdom', flag: '🇬🇧', introduction: 'The British Astronomy and Astrophysics Olympiad offers students in the United Kingdom the opportunity to develop their astronomy and astrophysics problem-solving skills.' },
  czech: { name: 'Czech Astronomy Olympiad', short: 'Czech AO', description: 'Czech Republic', flag: '🇨🇿', introduction: 'The Czech Astronomy Olympiad is a national competition that invites students to explore astronomical observation, theory, and problem-solving.' },
  arao: { name: 'All Russian Astronomy Olympiad', short: 'ARAO', description: 'Russia', flag: '🇷🇺', introduction: 'The All Russian Astronomy Olympiad is a national competition for school students, with astronomy problems across multiple stages.' },
  aoac: { name: 'AO Guide Astrophysics Challenge', short: 'AOAC', description: 'Open competition', flag: '', introduction: 'The AO Guide Astrophysics Challenge is an open competition offering astronomy and astrophysics problems to students interested in olympiad-style challenges.' },
  ioaajr: { name: 'International Olympiad on Astronomy and Astrophysics Junior', short: 'IOAA Jr.', description: 'International', flag: '', introduction: 'The International Olympiad on Astronomy and Astrophysics Junior brings younger students together for international astronomy and astrophysics challenges.' },
  iran: { name: 'Iran Astronomy Team Selection Tests', short: 'Iran TST', description: 'Iran', flag: '🇮🇷', introduction: 'Iran’s astronomy team selection tests challenge students with advanced astronomy and astrophysics problems as part of its olympiad programme.' },
  jao: { name: 'Japanese Astronomical Olympics', short: 'JAO', description: 'Japan', flag: '🇯🇵', introduction: 'The Japanese Astronomical Olympics is a national astronomy competition that encourages students to explore the universe through challenging problems.' },
  sao: { name: 'Singapore Astronomy Olympiad', short: 'SAO', description: 'Singapore', flag: '🇸🇬', introduction: 'The Singapore Astronomy Olympiad is a national competition that invites students to test their knowledge of astronomy and astrophysics.' },
} as const

export type ArchiveProblem = { id: string; olympiad: Competition; year: number; number: string; name: string; round: string; maxScore?: number; sourceUrl: string }

export type Competition = keyof typeof competitions
export type DocumentType = 'paper' | 'solution' | 'other'
export type ArchiveItem = {
  id: string; olympiad: Competition; year: number; edition: string; round: string; type: DocumentType;
  title: string; language: string; sourceName: string; sourceUrl: string | null; rights: string;
  accessType: 'hosted' | 'external' | 'metadata';
}
export const typeLabels: Record<DocumentType, string> = { paper: 'Question papers', solution: 'Solutions & answer keys', other: 'Other materials' }

export function mergeArchiveDocuments(documents: ArchiveItem[]): ArchiveItem[] {
  const merged = new Map<string, ArchiveItem>()
  for (const document of documents) {
    const key = document.sourceUrl ? `${document.olympiad}:${document.year}:${document.sourceUrl}` : document.id
    const existing = merged.get(key)
    if (!existing || (document.accessType === 'hosted' && existing.accessType !== 'hosted')) merged.set(key, document)
  }
  return [...merged.values()].sort((a, b) => b.year - a.year || a.title.localeCompare(b.title))
}
