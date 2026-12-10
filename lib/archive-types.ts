export const competitions = {
  ioaa: { name: 'International Olympiad on Astronomy and Astrophysics', short: 'IOAA', description: 'An international competition in astronomy and astrophysics.' },
  owao: { name: 'Open World Astronomy Olympiad', short: 'OWAO', description: 'An international astronomy competition.' },
  iao: { name: 'International Astronomy Olympiad', short: 'IAO', description: 'An international astronomy competition for students.' },
  inao: { name: 'Indian National Astronomy Olympiad', short: 'INAO', description: 'India' },
  bdoaa: { name: 'Bangladesh Olympiad on Astronomy and Astrophysics', short: 'BDOAA', description: 'Bangladesh' },
  caao: { name: 'Canadian Astronomy and Astrophysics Olympiad', short: 'CAAO', description: 'Canada' },
  usaao: { name: 'USA Astronomy and Astrophysics Olympiad', short: 'USAAAO', description: 'United States' },
  baao: { name: 'British Astronomy and Astrophysics Olympiad', short: 'BAAO', description: 'United Kingdom' },
  czech: { name: 'Czech Astronomy Olympiad', short: 'Czech AO', description: 'Czech Republic' },
} as const

export type Competition = keyof typeof competitions
export type DocumentType = 'paper' | 'solution' | 'other'
export type ArchiveItem = {
  id: string; olympiad: Competition; year: number; edition: string; round: string; type: DocumentType;
  title: string; language: string; sourceName: string; sourceUrl: string | null; rights: string;
  accessType: 'hosted' | 'external' | 'metadata';
}
export const typeLabels: Record<DocumentType, string> = { paper: 'Question papers', solution: 'Solutions & answer keys', other: 'Other materials' }
