import mongoose from 'mongoose'

const serviceSchema = new mongoose.Schema({
  id: { type: String, required: true }, title: { type: String, required: true, trim: true, maxlength: 100 },
  subtitle: { type: String, default: '', trim: true, maxlength: 140 }, description: { type: String, default: '', trim: true, maxlength: 1000 },
  icon: { type: String, default: '✦', maxlength: 8 }, color: { type: String, default: '#DAD4E4' }, image: { type: String, default: '' },
}, { _id: false })
const heroCardSchema = new mongoose.Schema({ label: { type:String, default:'A celebration', maxlength:80 }, images: { type:[String], default:[] } }, { _id:false })
const teamMemberSchema = new mongoose.Schema({ name:{type:String,default:'',maxlength:100},role:{type:String,default:'',maxlength:120},bio:{type:String,default:'',maxlength:500},image:{type:String,default:''} }, { _id:false })

const eventSiteContentSchema = new mongoose.Schema({
  key: { type: String, unique: true, default: 'site' },
  brandName: { type: String, default: 'Adorn Events', trim: true, maxlength: 80 },
  logoImage: { type: String, default: '' },
  contactEmail: { type: String, default: 'hello@adornevents.com', trim: true, maxlength: 254 },
  contactPhone: { type: String, default: '', trim: true, maxlength: 30 },
  location: { type: String, default: 'Dhaka, Bangladesh', trim: true, maxlength: 120 },
  heroEyebrow: { type: String, default: 'LET’S MAKE A DAY OF IT', trim: true, maxlength: 100 },
  heroTitle: { type: String, default: 'Your people. Your story. A day to remember.', trim: true, maxlength: 180 },
  heroText: { type: String, default: 'We plan the thoughtful, joy-filled celebrations that feel just like you.', trim: true, maxlength: 500 },
  heroImage: { type: String, default: '' },
  heroCards: { type:[heroCardSchema], default:[] },
  introTitle: { type: String, default: 'Big feelings, beautiful little details.', trim: true, maxlength: 180 },
  introText: { type: String, default: 'Weddings, birthdays and the just-because moments that make a life. We dream it up, bring your favorite people together and take care of the details so you can be there for it.', trim: true, maxlength: 1200 },
  introImage: { type: String, default: '' },
  aboutTitle: { type: String, default: 'A little heart in every detail', trim: true, maxlength: 180 },
  aboutText: { type: String, default: 'We believe the most beautiful celebrations feel like the people at their heart. Our team brings calm planning, curious creativity and a whole lot of care to every gathering.', trim: true, maxlength: 3000 },
  aboutImage: { type: String, default: '' },
  teamMembers: { type:[teamMemberSchema], default:[] },
  services: { type: [serviceSchema], default: [] },
  galleryImages: { type: [String], default: [] },
}, { timestamps: true, minimize: false })

export default mongoose.model('EventSiteContent', eventSiteContentSchema)
