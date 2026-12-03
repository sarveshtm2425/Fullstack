const express = require ("express")
const cors = require ("cors")

const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const userRoutes = require("./routes/userroutes")
const authRoutes = require("./routes/authroutes")
const errorhandling = require("./middleware/errorhandling")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use(errorhandling)
app.listen(5000,()=>{
    console.log("Server is running on port 5000")
    
})