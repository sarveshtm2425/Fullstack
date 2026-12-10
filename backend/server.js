const express = require ("express")
const cors = require ("cors")

const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const userRoutes = require("./routes/userroutes")
const authRoutes = require("./routes/authroutes")
const taskRoutes = require("./routes/taskroutes")
const projectRoutes = require("./routes/projectroutes");
const errorhandling = require("./middleware/errorhandling")
const ratelimit = require("./middleware/ratelimitmiddleware")


const app = express()

const allowedorigins = [
    "http://localhost:5173", "https://fullstack-qzw5.vercel.app"
]

const corsOptions = {
    origin: function(origin, callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true)
        }else{
            callback(new Error("Not allowed by CORS"))
        }
    },
    methods : ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders : ["Content-Type", "Authorization"]
}

app.use(cors(corsOptions))
app.use(express.json())

//app.use(ratelimit)
app.use("/api/auth", ratelimit,authRoutes);
app.use("/api/users",ratelimit, userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/projects", projectRoutes);
app.use(errorhandling)

app.listen(5000,"0.0.0.0",()=>{
    console.log("Server is running on port 5000")
    
})