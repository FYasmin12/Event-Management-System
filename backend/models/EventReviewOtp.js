import mongoose from 'mongoose'

const eventReviewOtpSchema = new mongoose.Schema({
  contact: { type: String, required: true, index: true },
  channel: { type: String, enum: ['email', 'sms'], required: true },
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'EventBooking', required: true },
  codeHash: { type: String, required: true },
  attempts: { type: Number, default: 0 },
  expiresAt: { type: Date, required: true, expires: 0 },
}, { timestamps: true })
export default mongoose.model('EventReviewOtp', eventReviewOtpSchema)
