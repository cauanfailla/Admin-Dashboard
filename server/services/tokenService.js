import jwt from "jsonwebtoken"

const ACCESS_SECRET = process.env.JWT_SECRET
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET

export function generateAccessToken(user) {
    return jwt.sign(
        {id: user.id, email: user.email, name: user.name, role: user.role, company_id: user.company_id},
        ACCESS_SECRET,
        {expiresIn: "15m"}
    )
}

export function generateRefreshToken(user) {
    return jwt.sign(
        {id: user.id},
        REFRESH_SECRET,
        {expiresIn: "7d"}
    )
}