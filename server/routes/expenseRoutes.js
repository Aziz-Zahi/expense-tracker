import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  addExpense,
  getExpenses,
  deleteExpense,
  updateExpense,
  getTotal,
} from "../controllers/expenseController.js";

const router = express.Router();

router.post("/", protect, addExpense);
router.get("/", protect, getExpenses);
router.delete("/:id", protect, deleteExpense);
router.put("/:id", protect, updateExpense);
router.get("/total", protect, getTotal);

export default router;