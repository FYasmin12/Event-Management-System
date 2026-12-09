import mongoose from 'mongoose'
import AppError from '../../../utils/AppError.js'
import * as service from '../services/eventService.js'

export async function submitBooking(req, res, next) {
  try { const result = await service.createBooking(req.body); return res.status(201).json({ success: true, message: result.emailSent ? 'Your enquiry receipt has been emailed.' : 'Your enquiry was saved, but we could not send the receipt email.', data: result }) }
  catch (error) { return next(error) }
}
export async function getReviews(_req, res, next) {
  try { const reviews = await service.listEventReviews(); return res.status(200).json({ success: true, count: reviews.length, data: reviews }) }
  catch (error) { return next(error) }
}
export async function getAdminBookings(_req, res, next) {
  try { const bookings = await service.listEventBookings(); return res.status(200).json({ success: true, count: bookings.length, data: bookings }) }
  catch (error) { return next(error) }
}
export async function sendReviewOtp(req, res, next) {
  try { const data = await service.requestReviewOtp(req.body); return res.status(200).json({ success: true, data }) }
  catch (error) { return next(error) }
}
export async function verifyReviewOtp(req, res, next) {
  try { const data = await service.verifyReviewOtp(req.body); return res.status(200).json({ success: true, data }) }
  catch (error) { return next(error) }
}
export async function submitReview(req, res, next) {
  try { const review = await service.createEventReview(req.body); return res.status(201).json({ success: true, message: 'Your review is now live. Thank you for sharing your story.', data: review }) }
  catch (error) { return next(error) }
}
export async function updateBookingStatus(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) throw new AppError('Booking not found.', 404)
    if (!['confirmed', 'completed'].includes(req.body.status)) throw new AppError('Status must be confirmed or completed.', 400)
    const result = await service.updateEventBookingStatus(req.params.id, req.body.status)
    return res.status(200).json({ success: true, data: { ...result.booking, notification: result.notification } })
  } catch (error) { return next(error) }
}
export async function getSiteContent(_req, res, next) {
  try { return res.status(200).json({success:true,data:await service.getEventSiteContent()}) }
  catch (error) { return next(error) }
}
export async function updateSiteContent(req, res, next) {
  try { return res.status(200).json({success:true,data:await service.updateEventSiteContent(req.body)}) }
  catch (error) { return next(error) }
}
export async function listVendors(req, res, next) {
  try { return res.status(200).json({success:true,data:await service.listEventVendors()}) }
  catch (error) { return next(error) }
}
export async function listAdminVendors(_req, res, next) {
  try { return res.status(200).json({success:true,data:await service.listEventVendors({includeInactive:true})}) }
  catch (error) { return next(error) }
}
export async function createVendor(req, res, next) {
  try { return res.status(201).json({success:true,data:await service.saveEventVendor(req.body)}) }
  catch (error) { return next(error) }
}
export async function updateVendor(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) throw new AppError('Vendor not found.',404)
    return res.status(200).json({success:true,data:await service.saveEventVendor(req.body,req.params.id)})
  } catch (error) { return next(error) }
}
export async function deleteVendor(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) throw new AppError('Vendor not found.',404)
    return res.status(200).json({success:true,data:await service.deleteEventVendor(req.params.id)})
  } catch (error) { return next(error) }
}
