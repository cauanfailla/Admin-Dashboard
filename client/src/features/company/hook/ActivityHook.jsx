import { useState, useEffect } from "react"
import { useUser } from "../../../context";
import { getActivity } from "../services/getActivity"

export function useActivity(limit = 5) {
    const {accessToken, setAccessToken, logout} = useUser()
    const [activity, setActivity] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(()=>{
        let cancelled = false
        const loadActivity = async ()=>{
            try {
                setLoading(true)
                setError(false)
                const data = await getActivity({accessToken, setAccessToken, logout}, limit)
                if (!cancelled) setActivity(data)
            } catch (error) {
                if (!cancelled) setError(error)
            } finally {
                if (!cancelled) setLoading(false)
            }
        }
        loadActivity()
    }, [accessToken, setAccessToken, logout])

    return {activity, setActivity, loading}
}