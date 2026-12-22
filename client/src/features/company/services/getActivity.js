import { apiFetch } from "../../../services/api";

export async function getActivity({accessToken, setAccessToken, logout} = {}, limit) {
    try {
        const result = await apiFetch(`/activity?limit=${limit}`, undefined, {accessToken, setAccessToken, onUnauthorized: logout})
        return result
    } catch (error) {
        console.error(error)
    }
}