import { useState } from 'react'
import { Link } from 'react-router-dom'
import { apiRequest, assetUrl } from '../api.js'
import { bookingDraftKey, selectedVendorsKey } from '../data/eventData.js'
import { useEventSite } from '../context/EventSiteProvider.jsx'

const STORAGE_KEY = bookingDraftKey
const blank = { name: '', phone: '', email: '', address: '', venue: '', eventType: '', eventDate: '', eventTime: '', budget: '', guests: '', notes: '' }
function savedForm() { try { return { ...blank, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') } } catch { return blank } }

export default function ContactPage() {
  const { vendors, content } = useEventSite()
  const [form, setForm] = useState(savedForm)
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const chosenIds = (() => { try { return JSON.parse(localStorage.getItem(selectedVendorsKey) || '[]') } catch { return [] } })()
  const chosen = vendors.filter((vendor) => chosenIds.includes(vendor._id))
  function update(event) { const next = { ...form, [event.target.name]: event.target.value }; setForm(next); localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) }
  async function submit(event) {
    event.preventDefault(); setBusy(true); setStatus('')
    try {
      let idempotencyKey = localStorage.getItem('adorn-booking-submission-id')
      if (!idempotencyKey) {
        idempotencyKey = crypto.randomUUID()
        localStorage.setItem('adorn-booking-submission-id', idempotencyKey)
      }
      const result = await apiRequest('/events/bookings', { method: 'POST', body: JSON.stringify({ ...form, idempotencyKey, selectedVendors: chosen.map((vendor) => ({id:vendor._id,name:vendor.name,category:vendor.category,note:vendor.description,location:vendor.location,price:vendor.price,phone:vendor.phone,email:vendor.email})) }) })
      setStatus(result.emailSent ? 'Your enquiry is saved and a receipt has been emailed. We’ll follow up soon.' : 'Your enquiry is saved, but the receipt email could not be delivered. We’ll follow up with you soon.')
      localStorage.removeItem('adorn-booking-submission-id'); localStorage.removeItem(STORAGE_KEY); localStorage.removeItem(selectedVendorsKey); setForm(blank)
    } catch (error) { setStatus(error.message || 'We couldn’t send that just now. Please try again in a moment.') }
    finally { setBusy(false) }
  }
  const field = (label, name, props = {}) => <label className="form-field"><span>{label}{props.required && <i> *</i>}</span><input name={name} value={form[name]} onChange={update} {...props}/></label>
  return <>
    <section className="page-intro contact-intro" style={(content.contactHeroImage||content.heroImage)?{'--page-hero-image':`url("${assetUrl(content.contactHeroImage||content.heroImage)}")`}:{}}><p className="eyebrow">{content.contactEyebrow||'THE FIRST LITTLE STEP'}</p><h1>{content.contactTitle||'Tell us what you’re'}<br/><em>{content.contactHighlight||'dreaming up.'}</em></h1><p>{content.contactText||'A few details help us understand what matters most. Share the date, the place or just the feeling you’re imagining—we’ll help you shape the rest.'}</p></section>
    <section className="contact-wrap section-pad"><div className="contact-note"><p className="eyebrow">A NOTE FROM US</p><h2>{content.contactNoteTitle||'There’s no such thing as too soon.'}</h2><p>{content.contactNoteText||'Whether you have every detail figured out or only a date and a feeling, we’d love to hear from you.'}</p><div className="contact-details"><span>✳</span><p>{content.location}<br/>Creating lovely days all over Bangladesh</p></div><div className="contact-details"><span>✉</span><p>{content.contactEmail}<br/>We usually reply within two working days.</p></div></div>
      <form className="booking-form" onSubmit={submit}><div className="form-heading"><div><p className="eyebrow">YOUR CELEBRATION</p><h2>{content.contactFormTitle||'Let’s get to know it.'}</h2></div></div>
        <div className="form-grid">{field('Your name', 'name', { placeholder: 'What should we call you?', required: true, autoComplete: 'name' })}{field('Mobile number', 'phone', { placeholder: '+880 1XXX-XXXXXX', required: true, type: 'tel', autoComplete: 'tel' })}{field('Email address', 'email', { placeholder: 'you@example.com', required: true, type: 'email', autoComplete: 'email' })}{field('Your address', 'address', { placeholder: 'Area, city', required: true, autoComplete: 'street-address' })}{field('Event venue', 'venue', { placeholder: 'Venue or area (if decided)', required: true })}
          <label className="form-field"><span>What are we celebrating? *</span><select name="eventType" value={form.eventType} onChange={update} required><option value="">Choose an event type</option>{['Wedding', 'Engagement', 'Birthday', 'Anniversary', 'Baby shower', 'Corporate event', 'Dinner party', 'Other'].map((v) => <option key={v}>{v}</option>)}</select></label>
          {field('Event date', 'eventDate', { type: 'date', required: true })}{field('Start time', 'eventTime', { type: 'time', required: true })}
          <label className="form-field"><span>Estimated budget *</span><select name="budget" value={form.budget} onChange={update} required><option value="">Choose a range</option>{['Under ৳2 lakh', '৳2–5 lakh', '৳5–10 lakh', '৳10–20 lakh', '৳20 lakh+', 'Still deciding'].map((v) => <option key={v}>{v}</option>)}</select></label>
          {field('Approximate guest count', 'guests', { type: 'number', min: '1', placeholder: 'e.g. 120' })}</div>
        <label className="form-field form-wide"><span>Anything else on your mind?</span><textarea name="notes" value={form.notes} onChange={update} rows="4" placeholder="A colour you love, a special moment, a question…"/></label>
        <div className="form-vendor-summary"><div><span className="eyebrow">YOUR VENDOR SHORTLIST</span><p>{chosen.length ? `${chosen.length} partner${chosen.length === 1 ? '' : 's'} selected` : 'Browse our favourite creative partners, or leave this for later.'}</p></div><Link to="/vendors" state={{fromBookingForm:true}} className="text-link">{chosen.length ? 'Edit shortlist' : 'Browse vendors'} <span>→</span></Link></div>
        {chosen.length > 0 && <div className="chosen-chips">{chosen.map((vendor) => <span key={vendor._id}>{vendor.name} <b>✓</b></span>)}</div>}
        {status && <p className={`form-status ${status.startsWith('Your note') || status.startsWith('Your enquiry') ? 'success' : ''}`} role="status">{status}</p>}
        <button className="button button-dark form-submit" type="submit" disabled={busy}>{busy ? 'Confirming…' : 'Confirm booking'} <span>↗</span></button>
      </form>
    </section>
  </>
}
