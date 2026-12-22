import { apiFetch } from "../../../services";

export async function updateUser(data, {accessToken, setAccessToken, logout} = {}) { 
    try {
        const result = await apiFetch(`/users`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},  
            body: JSON.stringify(data)
        }, {accessToken, setAccessToken, onUnauthorized: logout})
        return result
    } catch (err) {
        console.error("Error:", err)
    }
}