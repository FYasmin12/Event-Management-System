import mongoose from 'mongoose'

const eventVendorSchema = new mongoose.Schema({
  showcaseId: { type: String, default: '', trim: true, maxlength: 80 },
  name: { type: String, required: true, trim: true, maxlength: 100 },
  category: { type: String, required: true, trim: true, maxlength: 80 },
  description: { type: String, required: true, trim: true, maxlength: 600 },
  phone: { type: String, default: '', trim: true, maxlength: 40 },
  email: { type: String, default: '', trim: true, lowercase: true, maxlength: 254 },
  website: { type: String, default: '', trim: true, maxlength: 500 },
  instagram: { type: String, default: '', trim: true, maxlength: 500 },
  location: { type: String, default: 'Dhaka', trim: true, maxlength: 120 },
  price: { type: String, default: 'Ask for a quote', trim: true, maxlength: 120 },
  image: { type: String, default: '' },
  active: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  order: { type: Number, default: 0 },
}, { timestamps: true })

eventVendorSchema.index({ active: 1, order: 1, category: 1 })
export default mongoose.model('EventVendor', eventVendorSchema)
