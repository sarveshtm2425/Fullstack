const express = require ("express")
const cors = require ("cors")

const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const userRoutes = require("./routes/userroutes")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/users", userRoutes);

app.listen(5000,()=>{
    console.log("Server is running on port 5000")
    
})