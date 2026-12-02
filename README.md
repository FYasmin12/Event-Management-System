# Adorn Events

An event planning and vendor discovery site built with the existing MERN project layout. The starter ZIP described a skincare e-commerce store; its README and shop API contract were inherited project notes, not requirements for this event site.

## Run locally

You do not need XAMPP. This project uses Node.js and MongoDB (a local MongoDB service or MongoDB Atlas).

1. Install Node.js and make a MongoDB database available.
2. Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`, `JWT_SECRET`, and SMTP settings. Add Twilio settings if SMS review codes should be enabled.
3. In `backend`, run `npm install`, then `npm run admin:create` once to create the initial manager account, and `npm run dev` to start the API.
4. In `frontend`, run `npm install`, then `npm run dev`.
5. Open the Vite URL shown in the terminal. Set `VITE_API_URL` in `frontend/.env` only if the API is not at `http://localhost:5000/api`.
6. Add Cloudinary credentials in `backend/.env` to turn on image uploads in the studio dashboard.

## Event flows

- Contact enquiries are stored in MongoDB and sent to the customer as a confirmation email with their submitted details and vendor shortlist.
- Enquiry drafts and the selected vendor IDs are retained in the browser's local storage while navigating between Contact and Vendors.
- The Kind Words section on the homepage issues email or SMS one time codes only for bookings marked `completed`. An admin can list enquiries with `GET /api/admin/events/bookings` and mark one completed with `PATCH /api/admin/events/bookings/:id/status` using `{ "status": "completed" }` and an admin bearer token.
- Reviews appear publicly as soon as they are submitted after verification.
- The studio dashboard at `/admin` shows all bookings and manages the brand, page copy, every site image, service cards, and vendor profiles.
- All customer facing artwork is either an uploaded image or a CSS illustration. Upload the crown wordmark, home hero, welcome/about photos, service card photos, gallery, and partner portraits from `/admin`.

SMTP is required for enquiry email and email OTP. SMS OTP requires Twilio credentials. These remain server-side in `backend/.env` and must never be put in a `VITE_` variable.

## Project structure

```text
frontend/  React + Vite customer experience
backend/   Express + MongoDB API
```
