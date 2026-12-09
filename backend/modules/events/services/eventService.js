import { createHash, randomInt, timingSafeEqual } from 'node:crypto'
import jwt from 'jsonwebtoken'
import nodemailer from 'nodemailer'
import EventBooking from '../../../models/EventBooking.js'
import EventReview from '../../../models/EventReview.js'
import EventReviewOtp from '../../../models/EventReviewOtp.js'
import EventSiteContent from '../../../models/EventSiteContent.js'
import EventVendor from '../../../models/EventVendor.js'
import AppError from '../../../utils/AppError.js'

const normalizedPhone = (value = '') => value.replace(/\D/g, '')
const escapeHtml = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char])
const image = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`
export const defaultEventServices = [
  ['weddings','Weddings','Weddings & ceremonies','Full-service planning from the first moodboard to the final dance.','♡','#DAD4E4','photo-1519741497674-611481863552'],
  ['birthdays','Birthdays','Birthday celebrations','A little extra sparkle for the day that’s all about them.','✿','#DAD4E4','photo-1464366400600-7168b8af9bc3'],
  ['bridal-showers','Bridal showers','Bridal showers & hen dos','Gather your girls for a pretty, personal send-off.','❀','#DAD4E4','photo-1511795409834-ef04bbd61622'],
  ['baby-showers','Baby showers','Baby showers & reveals','A lovely welcome for the tiniest guest of honour.','✦','#DAD4E4','photo-1511795409834-ef04bbd61622'],
  ['engagements','Engagements','Engagement celebrations','Celebrate the yes with a day that feels like the two of you.','◇','#DAD4E4','photo-1523438885200-e635ba2c371e'],
  ['mehndi','Mehndi & Asian events','Mehndi & cultural celebrations','Colour, tradition and all your favourite people together.','✺','#DAD4E4','photo-1478146896981-b80fe463b330'],
  ['corporate','Corporate events','Corporate & brand events','Thoughtful launches, dinners and team gatherings.','▦','#DAD4E4','photo-1511578314322-379afb476865'],
  ['private','Private events','Private parties & gatherings','Make an ordinary day feel like a reason to celebrate.','♧','#DAD4E4','photo-1511795409834-ef04bbd61622'],
  ['proposals','Proposal setups','Proposals & the big question','Set the scene for one very important question.','♡','#DAD4E4','photo-1492684223066-81342ee5ff30'],
  ['floral','Floral & balloon décor','Florals & balloons','A room full of colour, movement and little surprises.','❋','#DAD4E4','photo-1490750967868-88aa4486c946'],
  ['venue','Venue styling','Full venue transformation','Bring your venue to life with a look all your own.','⌂','#DAD4E4','photo-1519167758481-83f550bb49b3'],
  ['bespoke','Bespoke celebrations','Something entirely your own','Have an idea that doesn’t fit a box? We’re all ears.','✧','#DAD4E4','photo-1478146896981-b80fe463b330'],
].map(([id,title,subtitle,description,icon,color,imageId])=>({id,title,subtitle,description,icon,color,image:image(imageId,900)}))
export const defaultSiteContent = {
  brandName:'Adorn Events', logoImage:'', contactEmail:'hello@adornevents.com', contactPhone:'', location:'Dhaka, Bangladesh',
  heroEyebrow:'CELEBRATE THE WAY YOU FEEL', heroTitle:'Here for the big days & the little details.',
  heroText:'Weddings, birthdays and all the beautiful in-between. We dream it up, dress it up and make it feel like you.', heroImage:image('photo-1519741497674-611481863552',2000),
  aboutHeroEyebrow:'A LITTLE ABOUT OUR STUDIO', aboutHeroTitle:'We believe in', aboutHeroHighlight:'getting together.', aboutHeroText:'The people, the place cards, the happy tears and one more song. We love all the things that make a gathering feel like yours.', aboutHeroImage:'',
  servicesEyebrow:'A LITTLE SOMETHING FOR EVERY OCCASION', servicesTitle:'Our', servicesHighlight:'Services', servicesText:'From intimate moments to full-scale celebrations, we bring thoughtful design and trusted people together. Explore the gatherings we love to make feel like yours.', servicesHeroImage:'',
  vendorsEyebrow:'THE PEOPLE WHO MAKE IT HAPPEN', vendorsTitle:'Our creative', vendorsHighlight:'partners.', vendorsText:'Meet the photographers, florists, caterers, decorators and makers we love working with. Browse the directory, find your favourites and save a shortlist for your celebration.', vendorsHeroImage:'',
  galleryEyebrow:'A FEW DAYS WE STILL THINK ABOUT', galleryTitle:'Little moments,', galleryHighlight:'big memories.', galleryText:'Take a little look around: warm tables, thoughtful details and the happy moments that stay with us long after everyone heads home.', galleryHeroImage:'',
  contactEyebrow:'THE FIRST LITTLE STEP', contactTitle:'Tell us what you’re', contactHighlight:'dreaming up.', contactText:'A few details help us understand what matters most. Share the date, the place or just the feeling you’re imagining—we’ll help you shape the rest.', contactHeroImage:'', contactNoteTitle:'There’s no such thing as too soon.', contactNoteText:'Whether you have every detail figured out or only a date and a feeling, we’d love to hear from you.', contactFormTitle:'Let’s get to know it.',
  heroCards:[
    {label:'Weddings',images:['photo-1519741497674-611481863552','photo-1511795409834-ef04bbd61622','photo-1511795409834-ef04bbd61622','photo-1519167758481-83f550bb49b3','photo-1511578314322-379afb476865'].map((id)=>image(id,700))},
    {label:'The details',images:['photo-1490750967868-88aa4486c946','photo-1464366400600-7168b8af9bc3','photo-1478146896981-b80fe463b330','photo-1523438885200-e635ba2c371e','photo-1492684223066-81342ee5ff30'].map((id)=>image(id,700))},
    {label:'Gatherings',images:['photo-1511578314322-379afb476865','photo-1511795409834-ef04bbd61622','photo-1464366400600-7168b8af9bc3','photo-1511795409834-ef04bbd61622','photo-1519167758481-83f550bb49b3'].map((id)=>image(id,700))},
    {label:'Celebrations',images:['photo-1478146896981-b80fe463b330','photo-1492684223066-81342ee5ff30','photo-1519741497674-611481863552','photo-1523438885200-e635ba2c371e','photo-1490750967868-88aa4486c946'].map((id)=>image(id,700))},
    {label:'A little magic',images:['photo-1511795409834-ef04bbd61622','photo-1490750967868-88aa4486c946','photo-1511578314322-379afb476865','photo-1511795409834-ef04bbd61622','photo-1464366400600-7168b8af9bc3'].map((id)=>image(id,700))},
  ],
  introTitle:'Good days don’t have to be ordinary.', introText:'Tell us what you’re celebrating. We’ll bring the imagination, the good people and the details that make everyone say, “this feels like us.”', introImage:image('photo-1511795409834-ef04bbd61622',1100),
  aboutTitle:'Celebrations with a little more heart.', aboutText:'We’re a team of joyful planners, creative stylists and detail people. We believe your best day should feel personal, look wonderful and leave you free to enjoy every minute.', aboutImage:image('photo-1523438885200-e635ba2c371e',1200), services:defaultEventServices,
  teamMembers:[
    ['Samira Rahman','Lead planner','photo-1534528741775-53994a69daeb'],['Arif Karim','Creative director','photo-1500648767791-00dcc994a43e'],['Nusrat Jahan','Celebration stylist','photo-1531123897727-8f129e1688ce'],
    ['Farhan Ahmed','Event coordinator','photo-1506794778202-cad84cf45f1d'],['Tania Sultana','Floral designer','photo-1544005313-94ddf0286df2'],['Imran Chowdhury','Guest experience','photo-1507003211169-0a1dd7228f2d'],
    ['Mehnaz Islam','Production lead','photo-1488426862026-3ee34a7d66df'],['Rafi Ahmed','Styling assistant','photo-1507591064344-4c6ce005b128'],['Sadia Noor','Planning assistant','photo-1534751516642-a1af1ef26a56'],
    ['Sharmin Akter','Creative coordinator','photo-1517841905240-472988babdf9'],['Mahin Hossain','Logistics lead','photo-1560250097-0b93528c311a'],['Maliha Zaman','Event assistant','photo-1508214751196-bcfd4ca60f91'],
  ].map(([name,role,photoId])=>({name,role,bio:'Bringing a thoughtful eye and a calm hand to every celebration.',image:image(photoId,700)})),
  galleryImages:[],
}

function validImage(value) { return typeof value === 'string' && (!value || /^https:\/\//i.test(value) || value.startsWith('/uploads/')) }
function mailer() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS || !process.env.EMAIL_FROM) throw new AppError('Email delivery is not configured yet. Add SMTP settings to backend/.env.', 503)
  return nodemailer.createTransport({ host: SMTP_HOST, port: Number(SMTP_PORT), secure: process.env.SMTP_SECURE === 'true', auth: { user: SMTP_USER, pass: SMTP_PASS } })
}
async function sendSms(to, message) {
  const { TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM } = process.env
  if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_FROM) throw new AppError('SMS verification is not configured yet. Choose email or add Twilio settings.', 503)
  const body = new URLSearchParams({ To: to.startsWith('+') ? to : `+${to}`, From: TWILIO_FROM, Body: message })
  const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${TWILIO_ACCOUNT_SID}/Messages.json`, { method: 'POST', headers: { Authorization: `Basic ${Buffer.from(`${TWILIO_ACCOUNT_SID}:${TWILIO_AUTH_TOKEN}`).toString('base64')}`, 'Content-Type': 'application/x-www-form-urlencoded' }, body })
  if (!response.ok) throw new AppError('We could not send the text message. Please try email verification.', 502)
}

export async function createBooking(data) {
  const required = ['name', 'phone', 'email', 'address', 'venue', 'eventType', 'eventDate', 'eventTime', 'budget']
  const missing = required.filter((key) => typeof data[key] !== 'string' || !data[key].trim())
  if (missing.length) throw new AppError(`Please complete: ${missing.join(', ')}.`, 400)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) throw new AppError('Enter a valid email address.', 400)
  if (Number.isNaN(Date.parse(`${data.eventDate}T${data.eventTime}`))) throw new AppError('Enter a valid event date and time.', 400)
  if (data.selectedVendors && (!Array.isArray(data.selectedVendors) || data.selectedVendors.length > 16)) throw new AppError('The vendor shortlist is not valid.', 400)
  const smtp = mailer()
  const booking = await EventBooking.create({ ...Object.fromEntries(required.map((key) => [key, data[key].trim()])), phoneNormalized: normalizedPhone(data.phone), guests: data.guests ? Number(data.guests) : null, notes: String(data.notes || '').slice(0, 3000), selectedVendors: Array.isArray(data.selectedVendors) ? data.selectedVendors : [] })
  const vendorList = booking.selectedVendors.length ? booking.selectedVendors.map((v) => `<li><b>${escapeHtml(v.name)}</b> — ${escapeHtml(v.category)} · ${escapeHtml(v.note || '')} · ${escapeHtml(v.location || '')} · ${escapeHtml(v.price || '')}</li>`).join('') : '<li>No vendors selected yet</li>'
  const siteContent = await EventSiteContent.findOne({key:'site'}).select('brandName').lean()
  const brandName = siteContent?.brandName || 'Adorn Events'
  const body = `<h2>We’ve received your celebration enquiry</h2><p>Dear ${escapeHtml(booking.name)}, thank you for getting in touch. Here’s a copy of the details you shared:</p><dl>${[['Mobile', booking.phone], ['Email', booking.email], ['Address', booking.address], ['Venue', booking.venue], ['Event', booking.eventType], ['Date', booking.eventDate], ['Time', booking.eventTime], ['Budget', booking.budget], ['Guests', booking.guests || 'Not specified'], ['Notes', booking.notes || 'None']].map(([k, v]) => `<dt><b>${k}</b></dt><dd>${escapeHtml(v)}</dd>`).join('')}</dl><h3>Your vendor shortlist</h3><ul>${vendorList}</ul><p>We’ll be in touch soon. Warmly,<br/>${escapeHtml(brandName)}</p>`
  try {
    await smtp.sendMail({ from: process.env.EMAIL_FROM, to: booking.email, subject: `Your ${brandName} celebration enquiry`, html: body })
  } catch (error) {
    console.error('Booking confirmation email failed:', error.message)
    return { id: booking.id, emailSent: false }
  }
  return { id: booking.id, emailSent: true }
}

export async function listEventReviews() {
  return EventReview.find().sort({ createdAt: -1 }).limit(100).select('name rating text eventType createdAt').lean()
}

export async function listEventBookings() {
  return EventBooking.find().sort({ createdAt: -1 }).select('-phoneNormalized -__v').lean()
}

export async function requestReviewOtp({ contact, channel }) {
  if (typeof contact !== 'string' || !contact.trim() || !['email', 'sms'].includes(channel)) throw new AppError('Enter a booking email or mobile and choose a delivery method.', 400)
  const value = channel === 'email' ? contact.trim().toLowerCase() : normalizedPhone(contact)
  if (!value) throw new AppError('Enter a valid contact.', 400)
  const booking = await EventBooking.findOne({ status: 'completed', ...(channel === 'email' ? { email: value } : { phoneNormalized: value }) }).sort({ createdAt: -1 })
  if (!booking) throw new AppError('We could not find a completed celebration with those details. Please contact us if you think this is a mistake.', 404)
  if (await EventReview.exists({ booking: booking._id })) throw new AppError('A review has already been shared for this celebration. Thank you!', 409)
  const code = String(randomInt(0, 1000000)).padStart(6, '0')
  const brandName = (await EventSiteContent.findOne({key:'site'}).select('brandName').lean())?.brandName || 'Adorn Events'
  if (channel === 'email') await mailer().sendMail({ from: process.env.EMAIL_FROM, to: booking.email, subject: `Your ${brandName} review code`, text: `Your one time review code is ${code}. It expires in 10 minutes.` })
  else await sendSms(booking.phone, `${brandName} review code: ${code}. It expires in 10 minutes.`)
  await EventReviewOtp.create({ contact: value, channel, booking: booking._id, codeHash: createHash('sha256').update(code).digest('hex'), expiresAt: new Date(Date.now() + 10 * 60 * 1000) })
  return { sent: true }
}

export async function verifyReviewOtp({ contact, channel, otp }) {
  if (typeof contact !== 'string' || typeof otp !== 'string' || !['email', 'sms'].includes(channel)) throw new AppError('Enter the contact and six digit code.', 400)
  const value = channel === 'email' ? contact.trim().toLowerCase() : normalizedPhone(contact)
  const record = await EventReviewOtp.findOne({ contact: value, channel }).sort({ createdAt: -1 })
  if (!record || record.expiresAt <= new Date() || record.attempts >= 5) throw new AppError('That code has expired. Please request a new one.', 400)
  record.attempts += 1
  const supplied = createHash('sha256').update(otp).digest()
  const expected = Buffer.from(record.codeHash, 'hex')
  if (supplied.length !== expected.length || !timingSafeEqual(supplied, expected)) { await record.save(); throw new AppError('That code is not right. Please check it and try again.', 400) }
  await record.deleteOne()
  const verificationToken = jwt.sign({ bookingId: String(record.booking), purpose: 'event-review' }, process.env.JWT_SECRET, { expiresIn: '15m' })
  return { verificationToken }
}

export async function createEventReview({ verificationToken, name, rating, text }) {
  let payload
  try { payload = jwt.verify(verificationToken, process.env.JWT_SECRET) } catch { throw new AppError('Your verification has expired. Please verify again.', 401) }
  if (payload.purpose !== 'event-review' || !name?.trim() || !Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 5 || typeof text !== 'string' || text.trim().length < 15) throw new AppError('Add your name, a rating and at least 15 characters of review text.', 400)
  const booking = await EventBooking.findOne({ _id: payload.bookingId, status: 'completed' })
  if (!booking) throw new AppError('This celebration is not eligible for a review.', 403)
  try { return await EventReview.create({ booking: booking._id, name: name.trim(), rating: Number(rating), text: text.trim(), eventType: booking.eventType }) }
  catch (error) { if (error.code === 11000) throw new AppError('A review has already been shared for this celebration.', 409); throw error }
}

export async function getEventSiteContent() {
  const content = await EventSiteContent.findOne({ key: 'site' }).lean()
  const savedTeam = content?.teamMembers || []
  const teamMembers = [...savedTeam, ...defaultSiteContent.teamMembers.slice(savedTeam.length)].slice(0, 12)
  return { ...defaultSiteContent, ...(content || {}), services: content?.services?.length ? content.services : defaultEventServices, heroCards:content?.heroCards?.length===5?content.heroCards:defaultSiteContent.heroCards, teamMembers }
}

export async function updateEventSiteContent(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) throw new AppError('Site content must be an object.', 400)
  const fields = ['brandName','logoImage','contactEmail','contactPhone','location','heroEyebrow','heroTitle','heroText','heroImage','heroCards','introTitle','introText','introImage','aboutTitle','aboutText','aboutImage','teamMembers','galleryImages','services','aboutHeroEyebrow','aboutHeroTitle','aboutHeroHighlight','aboutHeroText','aboutHeroImage','servicesEyebrow','servicesTitle','servicesHighlight','servicesText','servicesHeroImage','vendorsEyebrow','vendorsTitle','vendorsHighlight','vendorsText','vendorsHeroImage','galleryEyebrow','galleryTitle','galleryHighlight','galleryText','galleryHeroImage','contactEyebrow','contactTitle','contactHighlight','contactText','contactHeroImage','contactNoteTitle','contactNoteText','contactFormTitle']
  const update = {}
  for (const field of fields) if (Object.hasOwn(input, field)) update[field] = input[field]
  if (Object.hasOwn(update,'brandName') && (!update.brandName?.trim() || update.brandName.length > 80)) throw new AppError('Add a brand name up to 80 characters.',400)
  for (const field of ['logoImage','heroImage','introImage','aboutImage','aboutHeroImage','servicesHeroImage','vendorsHeroImage','galleryHeroImage','contactHeroImage']) if (Object.hasOwn(update,field) && !validImage(update[field])) throw new AppError(`${field} must be an uploaded image or HTTPS URL.`,400)
  if (Object.hasOwn(update,'heroCards') && (!Array.isArray(update.heroCards) || update.heroCards.length !== 5 || update.heroCards.some((card)=>!card?.label?.trim() || !Array.isArray(card.images) || card.images.length !== 5 || card.images.some((photo)=>!validImage(photo))))) throw new AppError('Add exactly five photo cards with five valid images each.',400)
  if (Object.hasOwn(update,'teamMembers') && (!Array.isArray(update.teamMembers) || update.teamMembers.length !== 12 || update.teamMembers.some((member)=>!member?.name?.trim() || !member?.role?.trim() || !validImage(member.image||'')))) throw new AppError('Add twelve team profiles with a valid image for each person.',400)
  if (Object.hasOwn(update,'services')) {
    if (!Array.isArray(update.services) || update.services.length > 30) throw new AppError('Add up to 30 service cards.',400)
    if (update.services.some((item) => !item?.id?.trim() || !item?.title?.trim() || !validImage(item.image || ''))) throw new AppError('Each service needs a title and a valid uploaded image path.',400)
  }
  if (Object.hasOwn(update,'galleryImages') && (!Array.isArray(update.galleryImages) || update.galleryImages.length > 30 || update.galleryImages.some((image) => !validImage(image)))) throw new AppError('Gallery images must be uploaded images or HTTPS URLs.',400)
  for (const field of fields) if (!['services','galleryImages','heroCards','teamMembers'].includes(field) && Object.hasOwn(update,field) && typeof update[field] === 'string') update[field] = update[field].trim()
  if (!Object.keys(update).length) throw new AppError('No site content was provided.',400)
  const saved = await EventSiteContent.findOneAndUpdate({key:'site'},{$set:update,$setOnInsert:{key:'site'}},{new:true,upsert:true,runValidators:true}).lean()
  return { ...defaultSiteContent, ...saved }
}

export async function listEventVendors({ includeInactive = false } = {}) {
  return EventVendor.find(includeInactive ? {} : {active:true}).sort({featured:-1,order:1,name:1}).select('-__v').lean()
}

export async function saveEventVendor(input, id) {
  if (!input || typeof input !== 'object' || !input.name?.trim() || !input.category?.trim() || !input.description?.trim()) throw new AppError('Vendor name, category and description are required.',400)
  if (input.image !== undefined && !validImage(input.image)) throw new AppError('Vendor image must be uploaded or use an HTTPS URL.',400)
  const fields = ['name','category','description','phone','email','website','instagram','location','price','image','active','featured','order']
  const update = Object.fromEntries(fields.filter((field) => Object.hasOwn(input,field)).map((field) => [field,input[field]]))
  if (id) {
    const vendor = await EventVendor.findByIdAndUpdate(id,{$set:update},{new:true,runValidators:true}).select('-__v').lean()
    if (!vendor) throw new AppError('Vendor not found.',404)
    return vendor
  }
  return EventVendor.create(update)
}

export async function deleteEventVendor(id) {
  const vendor = await EventVendor.findByIdAndDelete(id).select('_id').lean()
  if (!vendor) throw new AppError('Vendor not found.',404)
  return { id: vendor._id }
}
