const express = require("express");
const verifyToken = require("../middleware/authMiddleware");
const User = require("../models/User");

const router = express.Router();


// Check Balance
router.get("/balance", verifyToken, async (req, res) => {

    try {
        const user = await User.findById(req.userId);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({
            balance: user.balance
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }

});


// Deposit Money
router.post("/deposit", verifyToken, async (req, res) => {

    try {
        const { amount } = req.body;

        if (!amount || amount <= 0) {
            return res.status(400).json({ message: "Invalid amount" });
        }

        const user = await User.findById(req.userId);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.balance += amount;

        await user.save();

        res.json({
            message: "Deposit successful",
            balance: user.balance
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error", error: error.message });
    }

});

module.exports = router;