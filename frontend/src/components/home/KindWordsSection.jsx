import { useEffect, useState } from 'react'
import { Autoplay, EffectCoverflow, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'
import { apiRequest } from '../../api.js'

const sampleReviews = [
  { _id: 'sample-1', name: 'Nadia & Rafi', rating: 5, text: 'They understood the feeling we wanted from the very first conversation. We got to be present with our people while every little detail was taken care of.', eventType: 'Wedding', sample: true },
  { _id: 'sample-2', name: 'Samira H.', rating: 5, text: 'The room felt like us, only more beautiful than we could have pictured. Our family is still talking about the flowers and the warm welcome.', eventType: 'Mehndi celebration', sample: true },
  { _id: 'sample-3', name: 'Tania & Imran', rating: 5, text: 'From the first moodboard to the last song, the team made the whole day feel calm and wonderfully personal.', eventType: 'Engagement', sample: true },
  { _id: 'sample-4', name: 'Farah & Sami', rating: 5, text: 'We could actually enjoy our wedding because every little detail was already in kind hands. The flowers, the timing, the whole feeling were just right.', eventType: 'Wedding', sample: true },
  { _id: 'sample-5', name: 'Nusrat A.', rating: 5, text: 'They turned my simple birthday idea into the loveliest evening. My parents still bring up the beautiful table and the thoughtful touches.', eventType: 'Birthday celebration', sample: true },
  { _id: 'sample-6', name: 'Maliha & Arif', rating: 5, text: 'Planning from another city felt easy. The team listened, kept us in the loop and made our engagement feel warm and completely ours.', eventType: 'Engagement', sample: true },
]

export default function KindWordsSection() {
  const [reviews, setReviews] = useState(sampleReviews)
  const [selectedReview, setSelectedReview] = useState(null)
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [channel, setChannel] = useState('email')
  const [otp, setOtp] = useState('')
  const [token, setToken] = useState('')
  const [name, setName] = useState('')
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)
  const [text, setText] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)
  const [formOpen, setFormOpen] = useState(false)
  const contact = channel === 'email' ? email : phone

  async function load() {
    try { const saved = await apiRequest('/events/reviews'); setReviews([...sampleReviews,...(saved || [])]) }
    catch { setReviews(sampleReviews) }
  }
  useEffect(() => { load() }, [])
  useEffect(() => {
    const closeOnEscape = (event) => { if (event.key === 'Escape') { setSelectedReview(null); setFormOpen(false) } }
    if (selectedReview || formOpen) document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [selectedReview, formOpen])

  async function sendCode(event) {
    event.preventDefault(); setBusy(true); setNotice('')
    try { await apiRequest('/events/reviews/otp', { method: 'POST', body: JSON.stringify({ contact, channel }) }); setNotice(`A one-time code is on its way by ${channel}.`) }
    catch (error) { setNotice(error.message) } finally { setBusy(false) }
  }
  async function verifyCode(event) {
    event.preventDefault(); setBusy(true); setNotice('')
    try { const result = await apiRequest('/events/reviews/verify', { method: 'POST', body: JSON.stringify({ contact, channel, otp }) }); setToken(result.verificationToken); setNotice('You’re verified. Tell us how your celebration felt.') }
    catch (error) { setNotice(error.message) } finally { setBusy(false) }
  }
  async function submitReview(event) {
    event.preventDefault(); setBusy(true); setNotice('')
    try { await apiRequest('/events/reviews', { method: 'POST', body: JSON.stringify({ verificationToken: token, name, rating, text }) }); setNotice('Thanks for sharing your story!'); setToken(''); setOtp(''); setEmail(''); setPhone(''); setName(''); setRating(0); setText(''); await load(); window.setTimeout(() => setFormOpen(false), 1000) }
    catch (error) { setNotice(error.message) } finally { setBusy(false) }
  }

  return <section id="kind-words" className="kindwords-section">
    <div className="kindwords-heading"><div><span className="eyebrow">KIND WORDS FROM OUR KIND OF PEOPLE</span><h2>What our customers <em>say.</em></h2></div><p>The best part of this work is hearing how it felt to be there.</p></div>
    <div className="kindwords-carousel" aria-label="Celebration reviews"><Swiper modules={[EffectCoverflow, Autoplay, Pagination]} effect="coverflow" centeredSlides loop grabCursor speed={650} autoplay={{ delay: 3400, disableOnInteraction: false, pauseOnMouseEnter: true }} pagination={{ clickable: true }} slidesPerView={1.08} coverflowEffect={{ rotate: 3, stretch: 15, depth: 95, scale: .94, modifier: 1, slideShadows: false }} breakpoints={{ 640: { slidesPerView: 1.6 }, 1024: { slidesPerView: 2.1 }, 1380: { slidesPerView: 2.5 } }}>
      {reviews.map((review) => <SwiperSlide key={review._id} className="!h-auto px-2 py-5"><button type="button" onClick={() => setSelectedReview(review)} className="kindwords-card"><span className="kindwords-stars" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}<i>{'★'.repeat(5 - review.rating)}</i></span><span className="kindwords-quote">“{review.text}”</span><span className="kindwords-author"><strong>{review.name}</strong><small>{review.eventType || 'An Adorn celebration'}</small></span><span className="kindwords-read">Read their story ↗</span></button></SwiperSlide>)}
    </Swiper></div>
    <div className="kindwords-invite"><div><span className="eyebrow">WERE WE PART OF YOUR DAY?</span><h3>There’s room for <em>your story.</em></h3><p>Only customers with a completed booking can leave a review. We’ll verify your contact first.</p></div><button type="button" className="pill-button pill-dark" onClick={() => { setFormOpen(true); setNotice('') }}>Write a review <span>↗</span></button></div>
    {selectedReview && <div className="kindwords-modal-scrim" onClick={() => setSelectedReview(null)}><article className="kindwords-review-modal" role="dialog" aria-modal="true" aria-label={`Review by ${selectedReview.name}`} onClick={(event) => event.stopPropagation()}><button className="kindwords-close" type="button" onClick={() => setSelectedReview(null)} aria-label="Close review">×</button><span className="kindwords-stars">{'★'.repeat(selectedReview.rating)}<i>{'★'.repeat(5 - selectedReview.rating)}</i></span><blockquote>“{selectedReview.text}”</blockquote><strong>{selectedReview.name}</strong><small>{selectedReview.eventType || 'An Adorn celebration'}</small></article></div>}
    {formOpen && <div className="kindwords-modal-scrim" onClick={() => setFormOpen(false)}><section className="kindwords-review-modal kindwords-form-modal" role="dialog" aria-modal="true" aria-labelledby="kindwords-form-title" onClick={(event) => event.stopPropagation()}><button className="kindwords-close" type="button" onClick={() => setFormOpen(false)} aria-label="Close form">×</button><header><span className="eyebrow">A NOTE FROM YOUR CELEBRATION</span><h3 id="kindwords-form-title">Share your <em>kind words.</em></h3><p>First, let’s confirm your booking. We’ll send one one-time code to the email or phone number on file.</p></header>
      {!token ? <><form onSubmit={sendCode} className="kindwords-form"><label>Email address<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required={channel === 'email'} placeholder="you@example.com"/></label><label>Mobile number<input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required={channel === 'sms'} placeholder="+880 1..."/></label><fieldset className="kindwords-channel"><legend>Send verification code by</legend><label><input type="radio" name="kindwords-channel" value="email" checked={channel === 'email'} onChange={() => setChannel('email')}/> Email</label><label><input type="radio" name="kindwords-channel" value="sms" checked={channel === 'sms'} onChange={() => setChannel('sms')}/> Text message</label></fieldset><button className="pill-button pill-dark" disabled={busy}>{busy ? 'Sending…' : 'Send verification code'} <span>→</span></button></form>{notice.includes('one-time code is on its way') && <form onSubmit={verifyCode} className="kindwords-form otp-kindwords"><label>One-time code<input value={otp} onChange={(e) => setOtp(e.target.value)} required inputMode="numeric" maxLength="6" placeholder="6 digits"/></label><button className="pill-button pill-dark" disabled={busy}>Verify & continue <span>→</span></button></form>}</> : <form onSubmit={submitReview} className="kindwords-form"><label>Your name<input value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your name"/></label><div className="kindwords-rating-field"><span>Your rating</span><div role="radiogroup" aria-label="Your rating" onMouseLeave={() => setHoverRating(0)}>{[1,2,3,4,5].map((value)=><button type="button" role="radio" aria-checked={rating===value} aria-label={`${value} stars`} key={value} onClick={()=>setRating(value)} onMouseEnter={()=>setHoverRating(value)} className={(value <= (hoverRating || rating) ? 'active ' : '')+'kindwords-rate-star'}>★</button>)}</div></div><label className="review-wide">Your review<textarea value={text} onChange={(e) => setText(e.target.value)} required minLength={15} rows={4} placeholder="What do you remember most about your day?"/></label><button className="pill-button pill-dark" disabled={busy || !rating}>{busy ? 'Sharing…' : 'Submit review'} <span>↗</span></button></form>}{notice && <div className="kindwords-notice" role="status">{notice}</div>}</section></div>}
  </section>
}
