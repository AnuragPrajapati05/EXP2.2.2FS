const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["deposit", "withdraw"],
      required: true
    },
    amount: {
      type: Number,
      required: true,
      min: 1
    },
    description: {
      type: String,
      trim: true,
      default: ""
    },
    balanceAfterTransaction: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: true,
      minlength: 6
    },
    accountNumber: {
      type: String,
      unique: true,
      required: true
    },
    balance: {
      type: Number,
      default: 0,
      min: 0
    },
    transactions: [transactionSchema]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);
