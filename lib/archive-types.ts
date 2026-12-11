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
  arao: { name: 'All Russian Astronomy Olympiad', short: 'ARAO', description: 'Russia' },
  aoac: { name: 'AO Guide Astrophysics Challenge', short: 'AOAC', description: 'Open competition' },
  ioaajr: { name: 'International Olympiad on Astronomy and Astrophysics Junior', short: 'IOAA Jr.', description: 'International Olympiad' },
  iran: { name: 'Iran Astronomy Team Selection Tests', short: 'Iran TST', description: 'Iran' },
  jao: { name: 'Japanese Astronomical Olympics', short: 'JAO', description: 'Japan' },
  sao: { name: 'Singapore Astronomy Olympiad', short: 'SAO', description: 'Singapore' },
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
