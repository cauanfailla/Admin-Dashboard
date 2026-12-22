import { apiFetch } from "../../../services/api"

export async function createPosition(data, {accessToken, setAccessToken, logout} = {}) {
    return await apiFetch("/position", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    },  {accessToken, setAccessToken, onUnauthorized: logout})
}

export async function getPositions({accessToken, setAccessToken, logout} = {}) {
    return await apiFetch(`/position`, undefined, {accessToken, setAccessToken, onUnauthorized: logout})        
}

export async function updatePosition(data, id, {accessToken, setAccessToken, logout} = {}) {
    return await apiFetch(`/position/${id}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    }, {accessToken, setAccessToken, onUnauthorized: logout})
}

export async function deletePosition(id, {accessToken, setAccessToken, logout} = {}) {
    return await apiFetch(`/position/${id}`, {
        method: "DELETE"
    }, {accessToken, setAccessToken, onUnauthorized: logout})
}