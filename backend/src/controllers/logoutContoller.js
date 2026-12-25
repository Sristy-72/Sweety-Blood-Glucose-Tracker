import { cookieOptions } from "../config/cookieOptions.js";

export default function logoutController(req, res) {
  res.clearCookie("token", cookieOptions);
  return res.json({ message: "Logged out successfully" });
}
