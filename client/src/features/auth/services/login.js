import { apiFetch } from "../../../services"

export async function login(data) {
    try {
        const result = await apiFetch("/auth/login", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            credentials: "include",
            body: JSON.stringify(data)
        })
        return result
    } catch (err) {
        console.error("Error:", err)
    }
    
}