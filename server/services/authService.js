import { create, findByEmail, findById } from '../models/user.js'
import { generateAccessToken } from './tokenService.js'
import bcrypt from 'bcrypt'
import dotenv from 'dotenv'
import jws from 'jsonwebtoken'
dotenv.config()
const ACCESS_SECRET = process.env.JWT_SECRET
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET

export async function registerUser({name, email, password}) {
    const existing = await findByEmail(email)
    if (existing) throw { status: 409, message: "Email already used" };
    const hash = await bcrypt.hash(password, 10)
    const user = await create(name, email, hash)
    const token = jws.sign({id: user.id, email: user.email, company_id: user.company_id}, ACCESS_SECRET, {expiresIn: "1h"})
    return {token}
}

export async function loginUser({email, password}) {
    const user = await findByEmail(email)
    if (!user) throw {status: 400, message: "Invalid credentials"};
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw { status: 400, message: "Invalid credentials" };
    return user
}

export async function refreshAccessToken(refreshToken) {
    const payload = jws.verify(refreshToken, process.env.JWT_REFRESH_SECRET)
    const user = await findById(payload.id)
    if (!user) {
        return null
    }
    const accessToken = generateAccessToken(user)
    return {accessToken}
}