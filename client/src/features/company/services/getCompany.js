import { apiFetch } from "../../../services/api";

export async function getCompany({accessToken, setAccessToken, logout} = {}) {
    try {
        const result = await apiFetch(`/company`, undefined, {accessToken, setAccessToken, onUnauthorized: logout})
        return result
    } catch (error) {
        console.error(error)
    }
}