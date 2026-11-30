export type FriendOption = {
  id: string
  name: string
  image: string | null
}

export type FriendRequestCard = FriendOption & {
  requestId: string
  email: string
}

export type QuizInvitationCard = {
  id: string
  quizType: 'constellation' | 'messier'
  score: number
  recipientScore: number | null
  totalQuestions: number
  status: 'pending' | 'accepted' | 'completed' | 'declined'
  playerName: string
  playerImage: string | null
}

export type SentQuizInvitationCard = Omit<QuizInvitationCard, 'playerName' | 'playerImage'> & {
  friendName: string
  friendImage: string | null
}
