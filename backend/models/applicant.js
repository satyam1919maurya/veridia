const mongoose = require("mongoose");

const applicantSchema = new mongoose.Schema(
    {
        jobId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "job",
            required: true,
        },

        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "candidate",
            // ref: "signup",
            required: true,
        },

        status: {
            type: String,
            enum: ["pending", "shortlisted", "rejected"],
            default: "pending",
        },

        appliedAt: {
            type: String,
            default: Date.now,
        },
        shortlistedAt: {
            type: String,
            // default: Date.now,
        },
        rejectedAt: {
            type: String,
            // default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model("applicants", applicantSchema);
