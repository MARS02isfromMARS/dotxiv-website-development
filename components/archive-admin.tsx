'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { competitions, typeLabels, type ArchiveItem } from '@/lib/archive-types'

export function ArchiveAdmin({ documents }: { documents: ArchiveItem[] }) {
  const router = useRouter()
  const [editing, setEditing] = useState<ArchiveItem | null>(null)
  const [access, setAccess] = useState('metadata')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [version, setVersion] = useState(0)
  function reset() { setEditing(null); setAccess('metadata'); setVersion(v => v + 1) }
  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setMessage('')
    try { const response = await fetch('/api/archive/documents', { method:'POST', body:new FormData(event.currentTarget) }); const result = await response.json(); if (!response.ok) throw new Error(result.error); reset(); setMessage('Document saved.'); router.refresh() } catch (error) { setMessage(error instanceof Error ? error.message : 'Could not save document.') } finally { setBusy(false) }
  }
  async function remove(item: ArchiveItem) {
    if (!window.confirm(`Remove “${item.title}” from the archive?`)) return
    setBusy(true); setMessage('')
    try { const response = await fetch('/api/archive/documents', { method:'DELETE', headers: { 'Content-Type':'application/json' }, body:JSON.stringify({ id:item.id }) }); const result = await response.json(); if (!response.ok) throw new Error(result.error); if (editing?.id === item.id) reset(); setMessage('Document removed.'); router.refresh() } catch (error) { setMessage(error instanceof Error ? error.message : 'Could not remove document.') } finally { setBusy(false) }
  }
  return <><p>Maintain source attribution and rights information for every entry. Only upload PDFs you are authorized to host and redistribute.</p><section className="arc-admin-section"><h2>{editing ? 'Edit document' : 'Add a document'}</h2><form className="arc-form" key={version} onSubmit={save}>
    <input type="hidden" name="id" value={editing?.id ?? ''}/>
    <label>Competition<select name="olympiad" defaultValue={editing?.olympiad ?? 'ioaa'}>{Object.entries(competitions).filter(([key]) => ['ioaa', 'owao', 'iao'].includes(key)).map(([k,v])=><option key={k} value={k}>{v.short}</option>)}</select></label><label>Year<input name="year" type="number" min="1900" max="2100" required defaultValue={editing?.year}/></label>
    <label>Edition<input name="edition" maxLength={120} defaultValue={editing?.edition}/></label><label>Round or stage<input name="round" maxLength={120} defaultValue={editing?.round}/></label>
    <label>Document type<select name="type" defaultValue={editing?.type ?? 'paper'}>{Object.entries(typeLabels).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label><label>Language<input name="language" maxLength={80} required defaultValue={editing?.language}/></label>
    <label className="arc-wide">Document title<input name="title" maxLength={200} required defaultValue={editing?.title}/></label><label>Source or publisher<input name="sourceName" maxLength={160} required defaultValue={editing?.sourceName}/></label><label>Authorized source URL (HTTPS)<input type="url" name="sourceUrl" maxLength={2000} defaultValue={editing?.sourceUrl ?? ''}/></label>
    <label className="arc-wide">Copyright, license, or permission details<textarea name="rights" maxLength={500} required defaultValue={editing?.rights}/></label><label className="arc-wide">Access method<select name="accessType" value={access} onChange={e=>setAccess(e.target.value)}><option value="metadata">Metadata only</option><option value="external">Authorized source link</option><option value="hosted">Host PDF on DotXiv</option></select></label>
    {access === 'hosted' && <><label className="arc-wide">PDF file (maximum 4 MiB){editing?.accessType === 'hosted' ? ' — leave empty to keep current file' : ''}<input type="file" name="file" accept="application/pdf,.pdf" required={editing?.accessType !== 'hosted'}/></label><label className="arc-check arc-wide"><input type="checkbox" name="rightsConfirmed" value="yes" required/> I confirm we have permission to host and redistribute this PDF.</label></>}
    <div className="arc-form-actions arc-wide"><button className="arc-button" disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Add document'}</button>{editing && <button className="arc-button secondary" type="button" onClick={reset}>Cancel editing</button>}</div>
  </form><p className="arc-message" role="status">{message}</p></section><section className="arc-admin-section"><h2>Current documents ({documents.length})</h2><div className="arc-admin-list">{documents.length === 0 ? <p>No documents have been added yet.</p> : documents.map(item=><article className="arc-admin-row" key={item.id}><div><strong>{item.title}</strong><small>{competitions[item.olympiad].short} · {item.year} · {typeLabels[item.type]} · {item.accessType}</small></div><button type="button" onClick={()=>{setEditing(item);setAccess(item.accessType);setVersion(v=>v+1);window.scrollTo({top:0,behavior:'smooth'})}}>Edit</button><button type="button" disabled={busy} onClick={()=>remove(item)}>Remove</button></article>)}</div></section></>
}
