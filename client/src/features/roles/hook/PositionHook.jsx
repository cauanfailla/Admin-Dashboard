import { useState, useEffect } from "react"
import { useUser } from "../../../context";
import { getPositions } from "../../../services";

export function usePositions() {
    const {accessToken, setAccessToken, logout} = useUser()
    const [positions, setPositions] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(()=>{
        let cancelled = false
        const loadPositions = async ()=>{
            try {
                setLoading(true)
                setError(null)
                const data = await getPositions({accessToken, setAccessToken, logout})
                if (!cancelled) setPositions(data);
            } catch (error) {
                if (!cancelled) setError(err);
            } finally {
                if (!cancelled) setLoading(false);
            }
        }
        loadPositions()
    }, [accessToken, setAccessToken, logout])

    return {positions, setPositions, loading, error}
}