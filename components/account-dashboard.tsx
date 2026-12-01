'use client'

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, Check, UserPlus } from 'lucide-react'
import {
  respondToFriendRequest,
  respondToQuizInvitation,
  sendFriendRequest,
} from '@/app/actions/social'
import { ProfileAvatar } from '@/components/profile-avatar'
import type { FriendOption, FriendRequestCard, QuizInvitationCard, SentQuizInvitationCard } from '@/lib/social-types'

type AccountDashboardProps = {
  profile: { name: string; email: string; image: string | null }
  friends: FriendOption[]
  incomingRequests: FriendRequestCard[]
  outgoingRequests: FriendRequestCard[]
  receivedChallenges: QuizInvitationCard[]
  sentChallenges: SentQuizInvitationCard[]
}

export function AccountDashboard({
  profile,
  friends,
  incomingRequests,
  outgoingRequests,
  receivedChallenges,
  sentChallenges,
}: AccountDashboardProps) {
  const router = useRouter()
  const [name, setName] = useState(profile.name)
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState<string | null>(null)
  const [removePhoto, setRemovePhoto] = useState(false)
  const [emailToAdd, setEmailToAdd] = useState('')
  const [profileMessage, setProfileMessage] = useState('')
  const [friendMessage, setFriendMessage] = useState('')
  const [pendingForm, setPendingForm] = useState<'profile' | 'friend' | null>(null)
  const [pendingRequestId, setPendingRequestId] = useState('')
  const [pendingChallengeId, setPendingChallengeId] = useState('')
  const [pageMessage, setPageMessage] = useState('')

  useEffect(() => {
    if (!photoFile) {
      setPhotoPreview(null)
      return
    }

    const preview = URL.createObjectURL(photoFile)
    setPhotoPreview(preview)
    return () => URL.revokeObjectURL(preview)
  }, [photoFile])

  async function handleProfileSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPendingForm('profile')
    setProfileMessage('')
    try {
      const formData = new FormData()
      formData.set('name', name)
      formData.set('removePhoto', String(removePhoto))
      if (photoFile) formData.set('photo', photoFile)

      const response = await fetch('/api/account/profile', { method: 'POST', body: formData })
      const result = await response.json() as { success: boolean; message: string }
      setProfileMessage(result.message)
      if (response.ok && result.success) window.location.reload()
    } catch {
      setProfileMessage('We could not save your profile. Please try again.')
    } finally {
      setPendingForm(null)
    }
  }

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (file.size > 4 * 1024 * 1024) {
      setProfileMessage('Choose an image that is 4 MB or smaller.')
      return
    }

    setPhotoFile(file)
    setRemovePhoto(false)
    setProfileMessage('')
  }

  function handlePhotoRemoval() {
    if (photoFile) {
      setPhotoFile(null)
      setRemovePhoto(false)
    } else {
      setRemovePhoto((current) => !current)
    }
    setProfileMessage('')
  }

  async function handleFriendSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setPendingForm('friend')
    setFriendMessage('')
    try {
      const result = await sendFriendRequest(emailToAdd)
      setFriendMessage(result.message)
      if (result.success) {
        setEmailToAdd('')
        router.refresh()
      }
    } catch {
      setFriendMessage('We could not send that request. Please try again.')
    } finally {
      setPendingForm(null)
    }
  }

  async function handleFriendResponse(requestId: string, response: 'accept' | 'decline') {
    setPendingRequestId(requestId)
    setPageMessage('')
    try {
      const result = await respondToFriendRequest(requestId, response)
      setPageMessage(result.message)
      if (result.success) router.refresh()
    } catch {
      setPageMessage('We could not update that friend request. Please try again.')
    } finally {
      setPendingRequestId('')
    }
  }

  async function handleChallengeResponse(invitationId: string, response: 'accept' | 'decline') {
    setPendingChallengeId(invitationId)
    setPageMessage('')
    try {
      const result = await respondToQuizInvitation(invitationId, response)
      setPageMessage(result.message)
      if (result.success && result.href) {
        router.push(result.href)
        return
      }
      if (result.success) router.refresh()
    } catch {
      setPageMessage('We could not update that challenge. Please try again.')
    } finally {
      setPendingChallengeId('')
    }
  }

  return (
    <div className="account-shell">
      <header className="account-heading">
        <div>
          <p className="account-eyebrow">DOTXIV · MEMBER SPACE</p>
          <h1>Your observing log.</h1>
          <p>Keep your profile current, find your observing partners, and trade field-test challenges.</p>
        </div>
        <div className="account-heading__profile">
          <ProfileAvatar name={profile.name} image={profile.image} className="profile-avatar--large" />
          <span>{friends.length} {friends.length === 1 ? 'friend' : 'friends'}</span>
        </div>
      </header>

      {pageMessage && <p className="account-form__message" role="status">{pageMessage}</p>}

      <div className="account-layout">
        <section className="account-panel account-panel--profile" aria-labelledby="profile-panel-title">
          <div className="account-panel__heading">
            <div>
              <p className="account-eyebrow">01 · PERSONAL DETAILS</p>
              <h2 id="profile-panel-title">Your profile</h2>
            </div>
            <ProfileAvatar name={name || profile.name} image={photoPreview ?? (removePhoto ? null : profile.image)} />
          </div>
          <p className="account-panel__lede">Your name and picture appear to people you connect with.</p>
          <form className="account-form" onSubmit={handleProfileSubmit}>
            <label className="account-field">
              <span>Display name</span>
              <input value={name} onChange={(event) => setName(event.target.value)} minLength={2} maxLength={60} required />
            </label>
            <div className="account-field">
              <span>Profile picture</span>
              <div className="account-photo-picker">
                <input
                  className="sr-only"
                  id="profile-photo"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handlePhotoChange}
                  aria-describedby="profile-image-help"
                />
                <label className="account-button account-button--secondary" htmlFor="profile-photo">Select from gallery</label>
                {(profile.image || photoFile) && (
                  <button className="account-photo-picker__remove" type="button" onClick={handlePhotoRemoval}>
                    {photoFile ? 'Clear selection' : removePhoto ? 'Keep current photo' : 'Remove photo'}
                  </button>
                )}
              </div>
              <small id="profile-image-help">Choose a JPG, PNG, or WebP image up to 4 MB.</small>
            </div>
            <div className="account-field">
              <span>Email</span>
              <input value={profile.email} readOnly aria-label="Account email, read only" />
              <small>Email is used for sign-in and friend requests.</small>
            </div>
            {profileMessage && <p className="account-form__message" role="status">{profileMessage}</p>}
            <button className="account-button account-button--primary" type="submit" disabled={pendingForm !== null}>
              {pendingForm === 'profile' ? 'Saving…' : 'Save profile'} <Check aria-hidden="true" />
            </button>
          </form>
        </section>

        <section className="account-panel" aria-labelledby="friends-panel-title">
          <div className="account-panel__heading">
            <div>
              <p className="account-eyebrow">02 · OBSERVING PARTNERS</p>
              <h2 id="friends-panel-title">Friends</h2>
            </div>
            <UserPlus aria-hidden="true" />
          </div>
          <p className="account-panel__lede">Add a DotXiv account by email, then challenge them from either field test.</p>
          <form className="account-add-friend" onSubmit={handleFriendSubmit}>
            <label className="account-field" htmlFor="friend-email">
              <span>Friend&apos;s email</span>
              <input
                id="friend-email"
                type="email"
                autoComplete="off"
                required
                maxLength={254}
                value={emailToAdd}
                onChange={(event) => setEmailToAdd(event.target.value)}
                placeholder="friend@example.com"
              />
            </label>
            <button className="account-button account-button--secondary" type="submit" disabled={pendingForm !== null}>
              {pendingForm === 'friend' ? 'Sending…' : 'Send request'} <ArrowRight aria-hidden="true" />
            </button>
          </form>
          {friendMessage && <p className="account-form__message" role="status">{friendMessage}</p>}

          <div className="account-list-block">
            <h3>Your friends <span>{friends.length}</span></h3>
            {friends.length ? (
              <ul className="account-people-list">
                {friends.map((friend) => (
                  <li key={friend.id}>
                    <ProfileAvatar name={friend.name} image={friend.image} />
                    <span>{friend.name}</span>
                    <span className="account-status account-status--accepted">Connected</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="account-empty">Your friends will appear here after they accept your request.</p>
            )}
          </div>

          {incomingRequests.length > 0 && (
            <div className="account-list-block">
              <h3>Requests for you <span>{incomingRequests.length}</span></h3>
              <ul className="account-people-list">
                {incomingRequests.map((request) => (
                  <li className="account-request" key={request.requestId}>
                    <ProfileAvatar name={request.name} image={request.image} />
                    <span className="account-request__identity"><strong>{request.name}</strong><small>{request.email}</small></span>
                    <span className="account-request__actions">
                      <button type="button" onClick={() => handleFriendResponse(request.requestId, 'accept')} disabled={pendingRequestId === request.requestId}>Accept</button>
                      <button type="button" onClick={() => handleFriendResponse(request.requestId, 'decline')} disabled={pendingRequestId === request.requestId}>Decline</button>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {outgoingRequests.length > 0 && (
            <div className="account-list-block">
              <h3>Sent requests <span>{outgoingRequests.length}</span></h3>
              <ul className="account-people-list">
                {outgoingRequests.map((request) => (
                  <li key={request.requestId}>
                    <ProfileAvatar name={request.name} image={request.image} />
                    <span>{request.name}</span>
                    <span className="account-status">Waiting</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="account-panel account-panel--wide" aria-labelledby="challenge-panel-title">
          <div className="account-panel__heading">
            <div>
              <p className="account-eyebrow">03 · FIELD TESTS</p>
              <h2 id="challenge-panel-title">Challenges</h2>
            </div>
            <span className="account-panel__count">{receivedChallenges.filter((challenge) => challenge.status === 'pending').length} NEW</span>
          </div>
          <p className="account-panel__lede">Take the same ten-question test as a friend and compare scores.</p>

          {receivedChallenges.length ? (
            <ul className="account-challenge-list">
              {receivedChallenges.map((challenge) => (
                <li className="account-challenge" key={challenge.id}>
                  <ProfileAvatar name={challenge.playerName} image={challenge.playerImage} />
                  <div className="account-challenge__copy">
                    <strong>{challenge.playerName} · {challenge.quizType === 'constellation' ? 'Constellation test' : 'Messier test'}</strong>
                    <span>
                      {challenge.status === 'completed'
                        ? `Scores: ${challenge.score}/${challenge.totalQuestions} and ${challenge.recipientScore ?? 0}/${challenge.totalQuestions}`
                        : `Friend scored ${challenge.score}/${challenge.totalQuestions}`}
                    </span>
                  </div>
                  {challenge.status === 'pending' ? (
                    <span className="account-challenge__actions">
                      <button type="button" onClick={() => handleChallengeResponse(challenge.id, 'accept')} disabled={pendingChallengeId === challenge.id}>
                        Accept &amp; start
                      </button>
                      <button type="button" onClick={() => handleChallengeResponse(challenge.id, 'decline')} disabled={pendingChallengeId === challenge.id}>Decline</button>
                    </span>
                  ) : challenge.status === 'accepted' ? (
                    <Link className="account-challenge__start" href={`/${challenge.quizType === 'constellation' ? 'constellations' : 'messier'}?challenge=${encodeURIComponent(challenge.id)}`}>
                      Start test <ArrowRight aria-hidden="true" />
                    </Link>
                  ) : (
                    <span className="account-status account-status--accepted">Complete</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="account-empty">Friend challenges will appear here. Finish either test to send one.</p>
          )}

          {sentChallenges.length > 0 && (
            <div className="account-list-block account-list-block--sent">
              <h3>Sent by you <span>{sentChallenges.length}</span></h3>
              <ul className="account-challenge-list">
                {sentChallenges.map((challenge) => (
                  <li className="account-challenge" key={challenge.id}>
                    <ProfileAvatar name={challenge.friendName} image={challenge.friendImage} />
                    <div className="account-challenge__copy">
                      <strong>You challenged {challenge.friendName} · {challenge.quizType === 'constellation' ? 'Constellation' : 'Messier'}</strong>
                      <span>
                        {challenge.status === 'completed'
                          ? `Scores: ${challenge.score}/${challenge.totalQuestions} and ${challenge.recipientScore ?? 0}/${challenge.totalQuestions}`
                          : `${challenge.score}/${challenge.totalQuestions} · ${challenge.status === 'pending' ? 'Waiting for your friend' : 'Accepted'}`}
                      </span>
                    </div>
                    <span className={`account-status${challenge.status === 'completed' ? ' account-status--accepted' : ''}`}>
                      {challenge.status === 'completed' ? 'Complete' : challenge.status === 'pending' ? 'Sent' : 'In progress'}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </div>

      <p className="account-footer-link"><Link href="/constellations">Return to the sky atlas</Link></p>
    </div>
  )
}
