import { apiFetch } from "../../../services";


export async function getStatistics(endpoint, {accessToken, setAccessToken, logout} = {}) {
    const result = await apiFetch(endpoint, undefined, {accessToken, setAccessToken, onUnauthorized: logout})
    return result
}