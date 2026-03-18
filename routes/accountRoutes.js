const express = require("express");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/account", authMiddleware, async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      data: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        accountNumber: req.user.accountNumber,
        balance: req.user.balance,
        transactions: req.user.transactions
      }
    });
  } catch (error) {
    next(error);
  }
});

router.post("/transaction", authMiddleware, async (req, res, next) => {
  try {
    const { type, amount, description } = req.body;

    if (!type || !["deposit", "withdraw"].includes(type)) {
      return res.status(400).json({
        success: false,
        message: "Transaction type must be either deposit or withdraw"
      });
    }

    if (typeof amount !== "number" || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Amount must be a positive number"
      });
    }

    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (type === "withdraw" && user.balance < amount) {
      return res.status(400).json({
        success: false,
        message: "Insufficient balance"
      });
    }

    // Balance mutation and transaction history are persisted together for a consistent account state.
    user.balance = type === "deposit" ? user.balance + amount : user.balance - amount;
    user.transactions.unshift({
      type,
      amount,
      description: description || "",
      balanceAfterTransaction: user.balance
    });

    await user.save();

    res.status(200).json({
      success: true,
      message: `${type} transaction completed successfully`,
      data: {
        accountNumber: user.accountNumber,
        currentBalance: user.balance,
        transaction: user.transactions[0]
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
