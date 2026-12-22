import express from 'express'
import cors from 'cors'
import routes from './routes/index.js'
import dotenv from 'dotenv'
import helmet from 'helmet'
import cookieParser from 'cookie-parser'

dotenv.config()
const port = process.env.PORT
const app = express()
app.use(cookieParser())
app.use(helmet()) 
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(routes)
app.use((err, req, res, next) => {
    console.error("Internal error:", err.stack)
    res.status(500).json({ success: false, message: "Internal server error" })
})
app.listen(port, ()=>{
    console.log("Server Running...")
})