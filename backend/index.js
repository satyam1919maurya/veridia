const express = require("express")
const mongoose = require("mongoose")
const app = express();
const cors = require("cors")
require("dotenv").config()

const connectDB = require("./config/db")
connectDB()

app.use(express.json())
app.use(cors())

// importing routes
const authRoutes = require("./routes/auth.routes")
const jobRoutes = require("./routes/jobpost.routes")
const applicantRoutes = require("./routes/applicant.routes");
const candidateRoutes = require("./routes/candidate.routes");

app.use("/uploads", express.static("uploads"));
// using routes for singup and login
app.use("/api", authRoutes)   //==> /api/signup
app.use("/api", jobRoutes)   //==> /api/job
app.use("/api", applicantRoutes)   //==> /api/applicant
app.use("/api", candidateRoutes)   //==> /api/applicant




const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`)
})