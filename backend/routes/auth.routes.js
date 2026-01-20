const express = require("express");
const router = express.Router();

const Candidate = require("../models/signup");

router.post("/signup", async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        const existing = await Candidate.findOne({ email });
        if (existing) {
            return res.json({ msg: `${email} already exists` });
        }

        if (password !== confirmPassword) {
            return res.json({ msg: "Password do not match" });
        }

        const candidate = new Candidate({
            name,
            email,
            password,
        });

        await candidate.save();

        res.json({ msg: "Signup successfully" });
    } catch (error) {
        res.json({ msg: "Server error" });
    }
});

// login 
router.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const candidate = await Candidate.findOne({ email });
        if (candidate) {
            if (candidate.email == email && candidate.password == password) return res.json({ msg: "valid", user: candidate })
            if (candidate.password != password) return res.json({ msg: "Wrong Password" })
        }
        return res.json({ msg: "user not found for " + email })
    } catch (error) {
        res.json({ msg: error.message });
        console.log(error.message)

    }
});

module.exports = router;
