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

// using routes for singup and login
app.use("/api", authRoutes)   //==> /api/signup







const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`)
})