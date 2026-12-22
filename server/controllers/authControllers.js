import * as authService from "../services/authService.js"
import { registerSchema, loginSchema} from '../validation/authSchema.js'
import { generateAccessToken, generateRefreshToken } from "../services/tokenService.js"

export async function register(req, res, next) {
    try {
        const parsed = registerSchema.safeParse(req.body)
        if(!parsed.success) return res.status(400).json({message: "Validation error", erros: parsed.error.format()})
        const user = await authService.registerUser(parsed.data)
        return res.status(201).json(user)
    } catch(err) {
        return next(err)
    }
}

export async function login(req, res, next) {
    try {
        const parsed = loginSchema.safeParse(req.body)
        if(!parsed.success) return res.status(400).json({message: "Validation error", erros: parsed.error.format()})
        const user = await authService.loginUser(parsed.data)
        const accessToken = generateAccessToken(user)
        const refreshToken = generateRefreshToken(user)
        
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            path: "/auth/refresh"
        })

        return res.status(200).json({
            accessToken,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        })
    } catch (err) {
        return next(err)
    }   
}

export async function refresh(req, res, next) {
    const token = req.cookies.refreshToken
    if (!token) {
        return res.status(401).json({ message: "No refresh token" })
    }
    try {
        const result = await authService.refreshAccessToken(token)
        if (!result) {
            return res.status(401).json({message: "Invalid refresh token"})
        }
        return res.json(result)
       
    } catch {
        return res.status(401).json({ message: "Invalid refresh token" })
    }
}

export async function logout(req, res) {
    res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        path: "/auth/refresh",
    })
    return res.status(204).end()
}