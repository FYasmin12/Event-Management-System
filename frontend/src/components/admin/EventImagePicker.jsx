import { useRef, useState } from 'react'
import { assetUrl, uploadImage } from '../../api.js'

export default function EventImagePicker({ label, value, onChange }) {
  const inputRef = useRef(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  async function choose(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setBusy(true); setError('')
    try { onChange(await uploadImage(file)) } catch (problem) { setError(problem.message) } finally { setBusy(false) }
  }
  return <div className="event-image-picker"><div><b>{label}</b><small>JPG, PNG or WEBP · up to 10 MB</small></div>
    {value ? <div className="event-image-preview"><img src={assetUrl(value)} alt={label}/><button type="button" onClick={() => onChange('')}>Remove</button></div> : <button type="button" disabled={busy} className="event-upload-button" onClick={() => inputRef.current?.click()}>{busy ? 'Uploading image…' : '+ Upload image'}</button>}
    <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={choose}/>
    {value && <button type="button" className="event-replace-button" disabled={busy} onClick={() => inputRef.current?.click()}>{busy ? 'Uploading…' : 'Replace image'}</button>}
    {error && <small className="event-upload-error">{error}</small>}
  </div>
}
