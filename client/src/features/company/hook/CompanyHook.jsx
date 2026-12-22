import { useState, useEffect } from "react"
import { useUser } from "../../../context";
import { getCompany } from "../services"

export function useCompany() {
    const {accessToken, setAccessToken, logout} = useUser()
    const [company, setCompany] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(()=>{
        let cancelled = false
        const loadCompany = async ()=>{
            try {
                setLoading(true)
                setError(false)
                const data = await getCompany({accessToken, setAccessToken, logout})
                if (!cancelled) setCompany(data)
            } catch (error) {
                if (!cancelled) setError(error)
            } finally {
                if (!cancelled) setLoading(false)
            }
        }
        loadCompany()
    }, [accessToken, setAccessToken, logout])

    return {company, setCompany, loading}
}