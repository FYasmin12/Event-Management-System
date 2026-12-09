import express from "express";
import { getMe, login, register, registerAdmin, resendVerificationEmail, verifyEmailLink } from "../controllers/authController.js";
import { requireAuth } from "../../../middlewares/authMiddleware.js";

const router = express.Router();
const signupAttempts = new Map();

function limitAdminSignup(req, res, next) {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  for (const [ip, attempt] of signupAttempts) if (now - attempt.startedAt >= windowMs) signupAttempts.delete(ip);
  const ip = req.ip || req.socket.remoteAddress || "unknown";
  const attempt = signupAttempts.get(ip);
  if (attempt && attempt.count >= 8) {
    res.set("Retry-After", "900");
    return res.status(429).json({ success: false, message: "Too many sign-up attempts. Please try again in 15 minutes." });
  }
  if (attempt) attempt.count += 1;
  else signupAttempts.set(ip, { startedAt: now, count: 1 });
  return next();
}

router.post("/register", register);
router.post("/admin-signup", limitAdminSignup, registerAdmin);
router.post("/login", login);
router.post("/verify-email", verifyEmailLink);
router.post("/resend-verification", resendVerificationEmail);
router.get("/me", requireAuth, getMe);

export default router;
