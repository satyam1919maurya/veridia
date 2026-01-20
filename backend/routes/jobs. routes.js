const express = require("express");
const router = express.Router();

const Candidate = reqiure("../models/signup")

router.post("/jobs", async (req, res) => {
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

router.post("/login", async (req, res) => {

})

module.exports = router;
