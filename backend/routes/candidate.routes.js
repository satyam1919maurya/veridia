const express = require("express");
const router = express.Router();
const Candidate = require("../models/candidate");
const Applicant = require("../models/applicant");
const uploadResume = require("../middleware/uploadResume");

/**
 * =====================================
 * PATCH PROFILE DETAILS (NO FILE)
 * =====================================
 * - Updates education, experience, skills, phone, etc.
 */
router.patch("/candidate/profile/:userId", async (req, res) => {
    try {
        const { userId } = req.params;

        // 1️⃣ Validate param
        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "User ID is required",
            });
        }

        // 2️⃣ Pick only allowed fields from body
        const updateData = {
            name: req.body.name,
            email: req.body.email,
            phone: req.body.phone,
            education: req.body.education,
            experience: req.body.experience,
            skills: req.body.skills,
        };

        // Remove undefined fields (clean update)
        Object.keys(updateData).forEach(
            (key) => updateData[key] === undefined && delete updateData[key]
        );

        // 3️⃣ Update profile
        const updatedProfile = await Applicant.findOneAndUpdate(
            { userId },          // match by signup userId
            { $set: updateData },
            {
                new: true,
                runValidators: true,
            }
        );

        // 4️⃣ Profile not found
        if (!updatedProfile) {
            return res.status(404).json({
                success: false,
                message: "Candidate profile not found",
            });
        }

        // 5️⃣ Success
        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            data: updatedProfile,
        });
    } catch (error) {
        console.error("Profile update error:", error);
        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
});

/**
 * =====================================
 * PATCH RESUME UPLOAD (FILE ONLY)
 * =====================================
 * - Uploads or replaces resume
 */
router.patch(
    "/candidate/resume/:userId",
    uploadResume.single("resume"),
    async (req, res) => {
        try {
            const { userId } = req.params;

            if (!req.file) {
                return res.status(400).json({
                    success: false,
                    message: "Resume file is required",
                });
            }

            const updatedProfile = await Candidate.findOneAndUpdate(
                { userId },
                {
                    resume: {
                        fileName: req.file.originalname,
                        fileUrl: `/uploads/resumes/${req.file.filename}`,
                        uploadedAt: new Date(),
                    },
                },
                { new: true }
            );

            if (!updatedProfile) {
                return res.status(404).json({
                    success: false,
                    message: "Candidate profile not found",
                });
            }

            res.status(200).json({
                success: true,
                message: "Resume uploaded successfully",
                data: updatedProfile,
            });
        } catch (error) {
            console.error("Resume upload error:", error);
            res.status(500).json({
                success: false,
                message: "Server error",
            });
        }
    }
);

module.exports = router;