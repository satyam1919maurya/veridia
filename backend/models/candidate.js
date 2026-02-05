const mongoose = require("mongoose");

/**
 * Candidate Profile Schema
 * - Stores profile-related data
 * - Linked to signup user via userId
 */
const candidateSchema = new mongoose.Schema(
    {
        // Reference to signup user
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "signup",
            required: true,
            unique: true, // one profile per user
        },

        // Basic info (copied from signup)
        name: {
            type: String,
            trim: true,
        },

        email: {
            type: String,
            lowercase: true,
        },

        phone: {
            type: String,
            trim: true,
        },

        // Education details
        education: {
            degree: String,
            university: String,
            startYear: String,
            endYear: String,
        },

        // Experience details
        experience: {
            role: String,
            company: String,
            startDate: String,
            endDate: String,
        },

        // Skills list
        skills: {
            type: [String],
            default: [],
        },

        // Resume info (file metadata only)
        resume: {
            fileName: String,
            fileUrl: String,
            uploadedAt: Date,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model("candidate", candidateSchema);