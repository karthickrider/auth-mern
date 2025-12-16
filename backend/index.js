import express from "express"
import { connectDB } from "./db/connectDb.js";
import cookieParser from "cookie-parser"
import cors from "cors"
import dotenv from "dotenv"
import authRoutes from "./routes/auth.route.js"

dotenv.config();

const app = express()

const PORT = 9595;

app.use(express.json())
app.use(express.urlencoded({extended : true}))
app.use(cookieParser())
app.use(cors({credentials : true}))


app.use("/api/auth", authRoutes)

app.listen(PORT, () => {
    connectDB();
    console.log(`server is running in port : http://localhost:${PORT}`)
})