const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Generates a bank-style numeric account number without requiring a separate account model.
const generateAccountNumber = () => {
  const timestamp = Date.now().toString().slice(-8);
  const randomDigits = Math.floor(1000 + Math.random() * 9000).toString();
  return `${timestamp}${randomDigits}`;
};

const signToken = (userId) =>
  jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "1h" });

router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password, initialDeposit } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required"
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists with this email"
      });
    }

    // Passwords are hashed before storage so plaintext credentials never reach the database.
    const hashedPassword = await bcrypt.hash(password, 10);
    const openingBalance =
      typeof initialDeposit === "number" && initialDeposit > 0 ? initialDeposit : 0;

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      accountNumber: generateAccountNumber(),
      balance: openingBalance,
      transactions:
        openingBalance > 0
          ? [
              {
                type: "deposit",
                amount: openingBalance,
                description: "Initial deposit",
                balanceAfterTransaction: openingBalance
              }
            ]
          : []
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        accountNumber: user.accountNumber,
        balance: user.balance
      }
    });
  } catch (error) {
    next(error);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    const token = signToken(user._id);

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        accountNumber: user.accountNumber,
        balance: user.balance
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
