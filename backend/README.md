# Adorn Events API

Express and MongoDB backend for event enquiries, customer confirmation email, site content and image references, partner profiles, and OTP-verified reviews.

## Local setup

1. Install Node.js and run MongoDB locally or create a MongoDB Atlas database.
2. Copy `.env.example` to `.env`. Set `MONGODB_URI`, a long random `JWT_SECRET`, admin credentials, working SMTP values, and Cloudinary credentials for dashboard image uploads. Configure Twilio credentials to enable SMS OTP.
3. Run `npm install`, then `npm run admin:create` once to create the initial admin account, then `npm run dev`.

The customer enquiry API is `POST /api/events/bookings`. It stores the booking in MongoDB and emails the customer the submitted details and selected vendors. SMTP must be configured for the request to be accepted.

Public review routes are `GET /api/events/reviews`, `POST /api/events/reviews/otp`, `POST /api/events/reviews/verify` and `POST /api/events/reviews`. OTPs can only be requested for a booking in `completed` status. Email OTP needs SMTP; SMS OTP needs Twilio.

Admin event routes require an admin JWT: `GET /api/admin/events/bookings` lists enquiries and `PATCH /api/admin/events/bookings/:id/status` accepts `confirmed` or `completed`. Mark an event completed only after it has taken place; this is the eligibility check for reviews.
