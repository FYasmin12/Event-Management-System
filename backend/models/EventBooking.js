import mongoose from 'mongoose'

const selectedVendorSchema = new mongoose.Schema({ id: String, name: String, category: String, note: String, location: String, price: String, phone: String, email: String }, { _id: false })
const eventBookingSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  phoneNormalized: { type: String, required: true, index: true },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
  address: { type: String, required: true, trim: true, maxlength: 300 },
  venue: { type: String, required: true, trim: true, maxlength: 300 },
  eventType: { type: String, required: true, trim: true, maxlength: 80 },
  eventDate: { type: String, required: true, trim: true },
  eventTime: { type: String, required: true, trim: true },
  budget: { type: String, required: true, trim: true, maxlength: 80 },
  guests: { type: Number, min: 1, max: 100000, default: null },
  notes: { type: String, trim: true, maxlength: 3000, default: '' },
  selectedVendors: { type: [selectedVendorSchema], default: [] },
  idempotencyKey: { type: String, default: undefined },
  enquiryEmailSent: { type: Boolean, default: false },
  enquiryEmailSentAt: { type: Date, default: null },
  status: { type: String, enum: ['inquiry', 'confirmed', 'completed'], default: 'inquiry', index: true },
}, { timestamps: true })
eventBookingSchema.index({ email: 1, phone: 1, createdAt: -1 })
eventBookingSchema.index({ idempotencyKey: 1 }, { unique: true, sparse: true })
export default mongoose.model('EventBooking', eventBookingSchema)
