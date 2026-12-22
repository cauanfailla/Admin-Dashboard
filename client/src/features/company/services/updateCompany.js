import { apiFetch } from "../../../services/api";

export async function updateCompany(data, {accessToken, setAccessToken, logout} = {}) {
    try {
        const result = await apiFetch(`/company`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        }, {accessToken, setAccessToken, onUnauthorized: logout})
        return result
    } catch (err) {
        console.error("Error:", err)
    }
}