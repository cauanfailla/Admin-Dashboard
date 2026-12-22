import { useState, useEffect } from "react"
import { useUser } from "../../../context";
import { getLeaves } from "../services";

export function useLeaves(employeeId) {
    const { accessToken, setAccessToken, logout } = useUser()
    const [leaves, setLeaves] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(()=>{
        if (!employeeId) return
        let cancelled = false
        const loadLeaves = async ()=>{
            try {
                setLoading(true)
                setError(null)
                const data = await getLeaves(employeeId, {accessToken, setAccessToken, logout})
                if (!cancelled) setLeaves(data);
            } catch (error) {
                if (!cancelled) setError(err);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }
        loadLeaves()
    }, [employeeId, accessToken, setAccessToken, logout])

    return {leaves, setLeaves, loading, error}
}