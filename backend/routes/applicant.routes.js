const express = require("express");
const router = express.Router();

const Job = require("../models/applicant");
const Applicant = require("../models/applicant");
const formateDate = require("../utils/dateformatter");
const formatDateTime = require("../utils/dateformatter");


// creating job 
/**
 * POST: Apply for a job
 */
router.post("/apply", async (req, res) => {
    try {
        const { jobId, userId } = req.body;
        console.log(jobId, userId)

        // 1️⃣ Basic validation
        if (!jobId || !userId) {
            return res.status(400).json({
                success: false,
                message: "jobId and userId are required",
            });
        }

        // 2️⃣ Check candidate profile exists
        const candidate = await Applicant.findById(userId);
        if (!candidate) {
            return res.status(400).json({
                success: false,
                message: "Please create your profile",
            });
        }

        // 3️⃣ Check resume uploaded
        if (!candidate.resume) {
            return res.status(400).json({
                success: false,
                message: "Resume not uploaded",
            });
        }

        // 4️⃣ Prevent duplicate application
        const alreadyApplied = await Applicant.findOne({ jobId, userId });
        if (alreadyApplied) {
            return res.status(409).json({
                success: false,
                message: "Already applied",
            });
        }

        // 5️⃣ Apply job
        const application = await Applicant.create({
            jobId,
            userId,
            appliedAt: new Date(),
            status: "pending",
        });

        res.status(201).json({
            success: true,
            message: "Job applied successfully",
            data: application,
        });
    } catch (error) {
        console.error("Apply job error:", error);
        res.status(500).json({
            success: false,
            message: error.message,
        });
    }
});

router.put("/applicants/:id/status", async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        // Allowed status values
        const allowedStatus = ["pending", "shortlisted", "rejected"];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({ message: "Invalid status value" });
        }

        // Prepare update object
        const updateData = {
            status,
        };

        // Set timestamps conditionally
        if (status === "shortlisted") {
            updateData.shortlistedAt = formatDateTime(Date.now());
            updateData.rejectedAt = null; // reset if previously rejected
        }

        if (status === "rejected") {
            updateData.rejectedAt = formatDateTime(Date.now());
            updateData.shortlistedAt = null; // reset if previously shortlisted
        }

        if (status === "pending") {
            updateData.shortlistedAt = null;
            updateData.rejectedAt = null;
        }

        const applicant = await Applicant.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        )
            .populate("userId")
            .populate("jobId", "title location");

        if (!applicant) {
            return res.status(404).json({ message: "Applicant not found" });
        }

        res.status(200).json({
            message: "Status updated successfully",
            data: applicant,
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});



/**
 * GET: Applicants by jobId 
*/
// getting all applicants for particular job
router.get("/applicants/:jobId", async (req, res) => {
    try {
        const { jobId } = req.params;
        console.log(jobId)

        const applicants = await Applicant.find({ jobId })
            .populate("userId") // candidates details
            .populate("jobId", "title location");

        res.status(200).json({
            count: applicants.length,
            data: applicants,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
        console.log(error.message)
    }
});

/**
 * GET: Jobs by Applicants 
*/
// getting all applied jobs for particular candidate
// router.get("/applications/:userId", async (req, res) => {
//     try {
//         // safety check
//         const { userId } = req.params;
//         console.log(userId)

//         if (!userId) {
//             return res.status(400).json({ message: "userId is required" });
//         }

//         const applications = await Applicant.find({ userId })
//             .populate("jobId", "title location")
//             .populate("userId", "name email");

//         res.status(200).json({
//             count: applications.length,
//             data: applications,
//         });
//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// });

// Get all applications for a particular candidate
router.get("/applications/:candidateId", async (req, res) => {
    try {
        const { candidateId } = req.params;

        // 1️⃣ Validate candidateId
        if (!candidateId) {
            return res.status(400).json({
                success: false,
                message: "Candidate ID is required",
            });
        }

        // 2️⃣ Fetch applications
        const applications = await Applicant.find({ userId: candidateId })
            .populate({
                path: "jobId",
                select: "title location",
            })
            .populate({
                path: "userId",
                select: "name email",
            })
            .lean();

        // 3️⃣ Empty state (frontend-friendly)
        if (!applications.length) {
            return res.status(200).json({
                success: true,
                count: 0,
                message: "No applications found",
                data: [],
            });
        }

        // 4️⃣ Success response
        res.status(200).json({
            success: true,
            count: applications.length,
            data: applications,
        });
    } catch (error) {
        console.error("Get applications error:", error);
        res.status(500).json({
            success: false,
            message: "Server error",
        });
    }
});


// gettting all candidates for particular status
router.get("/applicants/job/:status", async (req, res) => {
    try {
        const applicants = await Applicant.find({ status: req.params.status })
            .populate("userId", "name email ") // candidate details
            .populate("jobId", "title location");

        res.status(200).json({
            count: applicants.length,
            data: applicants,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// gettinga all shortlisted candidates
router.get("/shortlisted", async (req, res) => {
    try {
        const shortlisted = await Applicant.find({ status: "shortlisted" })
            .populate("userId")
            .populate("jobId", "title location");

        res.status(200).json({
            count: shortlisted.length,
            data: shortlisted,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
});

// router.get("/shortlisted", async (req, res) => {
//   try {
//     const shortlisted = await Applicant.find({
//       status: "shortlisted",
//       jobId: { $ne: null }
//     })
//       .populate("userId")
//       .populate("jobId", "title location");

//     res.status(200).json({
//       count: shortlisted.length,
//       data: shortlisted,
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// });





module.exports = router;