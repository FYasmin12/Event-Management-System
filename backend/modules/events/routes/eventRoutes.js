import express from 'express'
import { requireAuth } from '../../../middlewares/authMiddleware.js'
import { requireRole } from '../../../middlewares/roleMiddleware.js'
import { createVendor, deleteVendor, getAdminBookings, getSiteContent, getReviews, listAdminVendors, listVendors, sendReviewOtp, submitBooking, submitReview, updateBookingStatus, updateSiteContent, updateVendor, verifyReviewOtp } from '../controllers/eventController.js'

const publicRouter = express.Router()
const adminRouter = express.Router()
const windows = new Map()
function limitPublicRequests(req, res, next) {
  const now = Date.now()
  for (const [ip, state] of windows) if (now - state.startedAt > 10 * 60 * 1000) windows.delete(ip)
  const ip = req.ip || req.socket.remoteAddress || 'unknown'
  const state = windows.get(ip)
  if (state && state.count >= 12) { res.set('Retry-After', '600'); return res.status(429).json({ success: false, message: 'Too many requests. Please try again later.' }) }
  if (state) state.count += 1
  else windows.set(ip, { startedAt: now, count: 1 })
  return next()
}
publicRouter.post('/bookings', limitPublicRequests, submitBooking)
publicRouter.get('/reviews', getReviews)
publicRouter.get('/content', getSiteContent)
publicRouter.get('/vendors', listVendors)
publicRouter.post('/reviews/otp', limitPublicRequests, sendReviewOtp)
publicRouter.post('/reviews/verify', limitPublicRequests, verifyReviewOtp)
publicRouter.post('/reviews', limitPublicRequests, submitReview)
adminRouter.use(requireAuth, requireRole('admin'))
adminRouter.get('/bookings', getAdminBookings)
adminRouter.patch('/bookings/:id/status', updateBookingStatus)
adminRouter.get('/content', getSiteContent)
adminRouter.put('/content', updateSiteContent)
adminRouter.get('/vendors', listAdminVendors)
adminRouter.post('/vendors', createVendor)
adminRouter.patch('/vendors/:id', updateVendor)
adminRouter.delete('/vendors/:id', deleteVendor)

export { publicRouter as eventRoutes, adminRouter as adminEventRoutes }
