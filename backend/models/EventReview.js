import mongoose from 'mongoose'

const eventReviewSchema = new mongoose.Schema({
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'EventBooking', required: true, unique: true },
  name: { type: String, required: true, trim: true, maxlength: 80 },
  rating: { type: Number, required: true, min: 1, max: 5, validate: Number.isInteger },
  text: { type: String, required: true, trim: true, minlength: 15, maxlength: 1500 },
  eventType: { type: String, default: '' },
}, { timestamps: true })
eventReviewSchema.index({ createdAt: -1 })
export default mongoose.model('EventReview', eventReviewSchema)
