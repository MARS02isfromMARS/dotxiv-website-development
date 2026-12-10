export const competitions = {
  ioaa: { name: 'International Olympiad on Astronomy and Astrophysics', short: 'IOAA', description: 'An international competition in astronomy and astrophysics.' },
  owao: { name: 'Online World Astronomy Olympiad', short: 'OWAO', description: 'An international online astronomy competition.' },
  iao: { name: 'International Astronomy Olympiad', short: 'IAO', description: 'An international astronomy competition for students.' },
} as const

export type Competition = keyof typeof competitions
export type DocumentType = 'paper' | 'solution' | 'other'
export type ArchiveItem = {
  id: string; olympiad: Competition; year: number; edition: string; round: string; type: DocumentType;
  title: string; language: string; sourceName: string; sourceUrl: string | null; rights: string;
  accessType: 'hosted' | 'external' | 'metadata';
}
export const typeLabels: Record<DocumentType, string> = { paper: 'Question papers', solution: 'Solutions & answer keys', other: 'Other materials' }
