'use client'

import { useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowRight, Send } from 'lucide-react'
import { sendQuizInvitation } from '@/app/actions/social'
import type { FriendOption } from '@/lib/social-types'

type QuizChallengeProps = {
  quizType: 'constellation' | 'messier'
  score: number
  totalQuestions: number
  signedIn: boolean
  friends: FriendOption[]
}

export function QuizChallenge({ quizType, score, totalQuestions, signedIn, friends }: QuizChallengeProps) {
  const [friendId, setFriendId] = useState(friends[0]?.id ?? '')
  const [message, setMessage] = useState('')
  const [isSending, setIsSending] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!friendId) return
    setIsSending(true)
    setMessage('')
    try {
      const result = await sendQuizInvitation(friendId, quizType, score)
      setMessage(result.message)
    } catch {
      setMessage('We could not send this challenge. Please try again.')
    } finally {
      setIsSending(false)
    }
  }

  return (
    <section className="quiz-challenge" aria-labelledby={`challenge-title-${quizType}`}>
      <div className="quiz-challenge__copy">
        <p className="account-eyebrow">FIELD TEST · {quizType === 'constellation' ? '01' : '02'}</p>
          <h2 id={`challenge-title-${quizType}`}>Challenge a friend to this test.</h2>
          <p>Send your score to a friend, then compare results when they finish the same test.</p>
      </div>

      {!signedIn ? (
        <div className="quiz-challenge__prompt">
          <p>Log in or create an account to challenge a friend.</p>
          <div><Link href="/sign-in">Log in</Link><Link href="/sign-up">Sign up</Link></div>
        </div>
      ) : friends.length === 0 ? (
        <div className="quiz-challenge__prompt">
          <p>Add a friend before sending a challenge.</p>
          <Link href="/account">Manage friends <ArrowRight aria-hidden="true" /></Link>
        </div>
      ) : (
        <form className="quiz-challenge__form" onSubmit={handleSubmit}>
          <label className="account-field" htmlFor={`challenge-friend-${quizType}`}>
            <span>Challenge a friend</span>
            <select id={`challenge-friend-${quizType}`} value={friendId} onChange={(event) => setFriendId(event.target.value)}>
              {friends.map((friend) => <option key={friend.id} value={friend.id}>{friend.name}</option>)}
            </select>
          </label>
          <button className="account-button account-button--primary" type="submit" disabled={isSending || !friendId}>
            {isSending ? 'Sending…' : 'Send challenge'} <Send aria-hidden="true" />
          </button>
          {message && <p className="account-form__message" role="status">{message}</p>}
        </form>
      )}
    </section>
  )
}
