# Adorn Events API

Express and MongoDB backend for event enquiries, customer confirmation email, site content and image references, partner profiles, and OTP-verified reviews.

## Local setup

1. Install Node.js and run MongoDB locally or create a MongoDB Atlas database.
2. Create `.env`. Set `MONGODB_URI`, a long random `JWT_SECRET`, admin credentials for the first admin, working SMTP values, and Cloudinary credentials for production dashboard image uploads. To enable invite-only admin sign-up from the login page, also set a long random `ADMIN_SIGNUP_KEY`; keep it private and rotate it after use. Generate one with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. See the root `README.md` for setup notes.
3. Run `npm install`, then `npm run admin:create` once to create the initial admin account, then `npm run dev`.

The customer enquiry API is `POST /api/events/bookings`. It stores the booking in MongoDB and emails the customer the submitted details and selected vendors. SMTP must be configured for the request to be accepted. When an administrator changes an enquiry to `confirmed`, the customer receives a separate booking confirmation email; the status stays saved even if email delivery fails.

Public review routes are `GET /api/events/reviews`, `POST /api/events/reviews/otp`, `POST /api/events/reviews/verify` and `POST /api/events/reviews`. OTPs can only be requested for a booking in `completed` status and require both the booking email and mobile number to match the record. The verification code is sent by email only through SMTP.

Admin event routes require a valid admin JWT: `GET /api/admin/events/bookings` lists enquiries and `PATCH /api/admin/events/bookings/:id/status` accepts `confirmed` or `completed`. Mark an event completed only after it has taken place; this is the eligibility check for reviews. The login-page admin sign-up endpoint (`POST /api/auth/admin-signup`) requires the private `ADMIN_SIGNUP_KEY` and returns a JWT after creating the account. The dashboard’s additional-account form requires an existing admin JWT and role check.
