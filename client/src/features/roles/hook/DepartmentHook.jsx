import { useState, useEffect } from "react"
import { useUser } from "../../../context";
import { getDepartments } from "../services"

export function useDepartments() {
    const {accessToken, setAccessToken, logout} = useUser()
    const [departments, setDepartments] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(()=>{
        let cancelled = false
        const loadDepartments = async ()=>{
            try {
                setLoading(true)
                setError(null)
                const data = await getDepartments({accessToken, setAccessToken, logout})
                if (!cancelled) setDepartments(data);
            } catch (error) {
                if (!cancelled) setError(err);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }
        loadDepartments()
    }, [accessToken, setAccessToken, logout])

    return {departments, setDepartments, loading, error}
}