import { createContext, useState, useEffect, useContext } from "react"
export const AuthContext = createContext()
import { apiFetch } from "../services/api"
const API_URL = import.meta.env.API_URL || "http://localhost:3000"

export default function AuthProvider({children}) {
    const [accessToken, setAccessToken] = useState(null)
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        const restoreSession = async ()=>{
            try {
                const refreshRes  = await fetch("http://localhost:3000/auth/refresh", {
                    method: "POST",
                    credentials: "include"
                })
                
                if (!refreshRes.ok) throw new Error("refresh failed")
                const { accessToken } = await refreshRes.json()
                setAccessToken(accessToken)
                const userRes = await fetch("http://localhost:3000/user", {
                    headers: {
                        authorization: `Bearer ${accessToken}`
                    }
                })
                if (!userRes.ok) {
                    
                    throw new Error("user fetch failed")
                } 
                const userData = await userRes.json()
                setUser(userData)
            } catch (error) {
                console.warn("Session restore failed", error)
            } finally {
                setLoading(false)
            }
        }
        restoreSession()
    },[])

    const setAuthUser = (userData)=>{
        setUser(userData)
    }

    const logout = async () => {
        await fetch("http://localhost:3000/auth/logout", {
            method: "POST",
            credentials: "include"
        })
        setUser(null)
        setAccessToken(null)
    }

    return (
        <AuthContext.Provider value={{ accessToken, setAccessToken, user, loading, logout, setAuthUser  }}>
            {children}
        </AuthContext.Provider>
    )
}

export function useUser() {
    return useContext(AuthContext)
}