const API_URL = import.meta.env.API_URL || "http://localhost:3000"

async function refreshAccessToken() {
    const res = await fetch(`${API_URL}/auth/refresh`, {
        method: "POST",
        credentials: "include"
    })
    if (!res.ok) throw new Error("Refresh failed")
    return res.json()
}

export async function apiFetch(endpoint, options = {}, {accessToken, setAccessToken, onUnauthorized} = {}) {
    const doRequest = async (token)=> {
        return fetch(`${API_URL}${endpoint}`, {
            ...options,
            credentials: "include",
            headers: {
                ...(token ?{authorization: `Bearer ${token}`} : {}),
                ...(options.headers || {})
            }
        })
    }
    let res = await doRequest(accessToken)
    if(res.status === 401 || res.status === 403) {
        try {
            const data = await refreshAccessToken()
            setAccessToken?.(data.accessToken)
            res = await doRequest(data.accessToken);
        } catch (err) {
            onUnauthorized?.();
            throw new Error("Session expired. Please login again.");
        }
    }
    if (!res.ok) {
        const text = await res.text().catch(() => "");
        throw new Error(`${res.status} - ${res.statusText}${text ? ` - ${text}` : ""}`);
    }
    if (res.status === 204) return null;
    return res.json();
}