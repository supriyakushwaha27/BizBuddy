import User from "../models/User.js";
import { parseSheet } from "../services/sheetParser.js";
import { buildDashboard } from "../services/riskEngine.js";
import { getAIAdvice } from "../services/aiService.js";
import { sendRiskEmail } from "../services/emailService.js";

export const getDashboard = async (req, res) => {
  const user = await User.findById(req.userId);

  if (!user?.sheets?.inventory) {
    return res.status(404).json({ msg: "No sheets connected" });
  }

  // ---------- FETCH SHEETS ----------
  const inventory = await parseSheet(user.sheets.inventory);
  const payments = await parseSheet(user.sheets.payments);
  const staff = await parseSheet(user.sheets.staff);

  // ---------- BUILD DASHBOARD ----------
  const { stats, alerts } = buildDashboard(
    inventory,
    payments,
    staff
  );

  // ---------- AI ----------
  const recommendation = await getAIAdvice({
    riskScore: stats.riskScore,
    lowStockItems: alerts.map(a => a.message),
    pendingPayments: stats.pendingPayments,
    activeStaff: stats.activeStaff,
  });

  // ==============================
  // ⭐ SMART EMAIL LOGIC
  // ==============================

  const now = new Date();
  const cooldownMinutes = 30;

  const riskChanged =
    user.lastRiskScore !== stats.riskScore;

  const cooldownPassed =
    !user.lastRiskEmailAt ||
    (now - user.lastRiskEmailAt) / 1000 / 60 >
      cooldownMinutes;

  if (riskChanged && cooldownPassed) {
    await sendRiskEmail(user.email, {
      ...stats,
      alerts,
    });

    user.lastRiskScore = stats.riskScore;
    user.lastRiskEmailAt = now;
    await user.save();
  }

  // ---------- TIMELINE ----------
  const timeline = [
    "Google Sheets synced",
    "Risk analysis completed",
    "AI recommendation generated",
  ];

  // ---------- RESPONSE ----------
  res.json({
    stats,
    alerts,
    recommendation,
    timeline,
    inventory,
    staff,
    payments,
  });
};
