import { createContext, useState, useEffect, useContext, useMemo } from "react";
import { getStatistics } from "../services/getStatistics";
import { useUser } from "../../../context";

export const StatisticContext = createContext(null)

const ENDPOINTS = {
    hire: "/employee/stats/monthly-hires",
    departure: "/employee/stats/monthly-departures",
    leave: "/employee/stats/monthly-leaves",
    status: "/employee/stats/status",
    avg_salary: "/employee/stats/avg-salary",
    departments_employees: "/employee/stats/department-employee",
};

export default function StatisticProvider({children}) {
    const { accessToken, setAccessToken, logout } = useUser();
    const [stats, setStats] = useState({
        hire: null,
        departure: null,
        leave: null,
        status: null,
        avg_salary: null,
        departments_employees: null,
    });
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null);

    useEffect(()=>{
        let cancelled = false

        async function loadAllStats() {
            setLoading(true)
            setError(null)
            try {
                const entries = await Promise.all(
                    Object.entries(ENDPOINTS).map(async ([key, endpoint])=> {
                        const data = await getStatistics(endpoint, {accessToken, setAccessToken, logout})
                        return [key, data]
                    })
                )
                if (!cancelled) {
                    setStats((prev)=> ({
                        ...prev,
                        ...Object.fromEntries(entries)
                    }))
                }
            } catch (error) {
                if(!cancelled) setError(err)
                console.error("Failed to fetch statistcs:", error);
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        if(accessToken) loadAllStats()
        else setLoading(false)
        
        return ()=>{
            cancelled = true
        }
    }, [accessToken, setAccessToken, logout])

    const value = useMemo(()=>({...stats, loading, error }), [stats, loading, error])

    return (
        <StatisticContext.Provider value={value}>
            {children}
        </StatisticContext.Provider>
    )
}

export function useStatistic() {
    const ctx = useContext(StatisticContext);
    if (!ctx) throw new Error("useStatistic must be used within StatisticProvider");
    return ctx;
}