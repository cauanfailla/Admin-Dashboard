import jws from 'jsonwebtoken'
import dotenv from 'dotenv'
const JWT_SECRET = process.env.JWT_SECRET
dotenv.config()

export async function authMiddleware(req, res, next) {
    const authHeader = req.headers["authorization"]
    if (!authHeader) {
        return res.status(401).json({message: "No token provided"})
    }
    const token = authHeader.split(" ")[1]
    try {
        const decoded = jws.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next()
    } catch (err) {
        return res.status(403).json({message: "Invalid or expired token"})
    }
}