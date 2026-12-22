import { createContext, useState, useEffect, useContext } from "react"
import { apiFetch } from "../../../services";
import { useUser } from "../../../context";
export const EmployeeContext = createContext()

export default function EmployeeProvider({children}) {
    const {accessToken, setAccessToken, logout} = useUser()
    const [employees, setEmployees] = useState(null)
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        let cancelled = false;
        const loadEmployees = async ()=>{
            try {
                setLoading(true)
                const data = await apiFetch("/employee", undefined, {accessToken, setAccessToken, onUnauthorized: logout})    
                console.log(data)
                if (!cancelled) setEmployees(data);
            } catch (error) {
                console.error(error)
            } finally {
                if (!cancelled) setLoading(false);
            }
        }

        loadEmployees()
    }, [])

    function getEmployeeById(id) {
        return employees.find(e => e.id == id) || null;
    }
    return (
        <EmployeeContext.Provider value={{employees, setEmployees, loading, getEmployeeById}}>
            {children}
        </EmployeeContext.Provider>
    )

}

export function useEmployee() {
    return useContext(EmployeeContext)
}