# Adorn Events

An end-to-end event planning and vendor discovery website built for Adorn Events. The project brings the customer experience and the event team’s admin studio together: customers can explore celebrations, shortlist vendors, submit event enquiries, and share a review after their event; admins can manage the website and follow each enquiry through confirmation and completion.

## What I built

### Customer website

- Responsive, multi-page experience for Home, About, Services, individual celebration types, Vendors, Gallery, and Booking / Contact.
- Service and vendor discovery with category filters, vendor shortlisting, and a shortlist carried into the enquiry form.
- Booking enquiry form that collects event, date, venue, budget, guest, contact, and vendor details.
- Customer email receipts, followed by a separate confirmation email when an admin confirms an enquiry.
- Review submission restricted to completed bookings and verified with a one-time code sent by email.

### Admin studio

- Booking dashboard for reviewing enquiries and changing their status from inquiry to confirmed to completed.
- Page-by-page website editor for brand details, page copy, services, photos, gallery, and team profiles.
- Vendor management to add, edit, and remove partner profiles.
- Admin account sign-up link on the sign-in screen, with invite-code protection and automatic JWT sign-in after registration.
- Signed-in administrators can also create additional admin accounts from the dashboard using their JWT and admin role.

## How it works

The React frontend communicates with an Express API. The API stores bookings, vendor records, reviews, and site content in MongoDB. Admin sign-in uses JWTs; protected API routes verify the token and enforce the user’s role on the server. Passwords are hashed before storage. Email is sent through Nodemailer and SMTP for event enquiries, booking confirmations, and review codes. The site editor uses Cloudinary for persistent image storage when configured.

## Technology

- **Frontend:** React, Vite, React Router, Swiper
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication and security:** JWT, bcrypt, role-based access checks
- **Email:** Nodemailer with SMTP; Ethereal sandbox is the default for account verification emails
- **Image hosting:** Cloudinary (local disk fallback in development)

## Project layout

```text
frontend/  Customer-facing website and admin studio
backend/   API, MongoDB models, authentication, email, uploads
```

## Run locally

1. Install Node.js and provide a local MongoDB database or MongoDB Atlas connection.
2. Create `backend/.env` with `MONGODB_URI`, `JWT_SECRET`, SMTP values, and admin bootstrap values. Set a private `ADMIN_SIGNUP_KEY` to allow invite-only admin sign-up from `/admin`. Generate a key with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. Add Cloudinary credentials for image hosting. On Vercel, add the key to the backend project's environment variables and redeploy. See `backend/README.md` for commands and setup details.
3. From `backend/`, run `npm install`, `npm run admin:create` for the first admin, and `npm run dev`.
4. From `frontend/` in a second terminal, run `npm install` and `npm run dev`.
5. Open the Vite URL shown in the terminal. The admin studio is at `/admin`.

Do not commit `.env` files or credentials. In production, configure SMTP, Cloudinary, MongoDB, a strong JWT secret, and the deployed frontend origin.
