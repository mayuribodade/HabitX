import express from "express";
import {
  getHabitInsights,
  getWeeklyReport,
  chatWithCoach,
  suggestHabits,
  getRecoveryPlan,
  getMorningMotivation,
} from "../controllers/aiController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.use(protect);
router.post("/insights", getHabitInsights);
router.post("/weekly-report", getWeeklyReport);
router.post("/chat", chatWithCoach);
router.post("/suggest-habits", suggestHabits);
router.post("/recovery-plan", getRecoveryPlan);
router.get("/morning", getMorningMotivation);

export default router;
