import { apiFetch } from "../../../services"

export async function register(data) {
    try {
        const result = await apiFetch("/auth/register", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        })
        return result
    } catch (err) {
        console.error("Error:", err)
    }
    
}