import { apiFetch } from "../../../services/api"

export async function createLeave(data, {accessToken, setAccessToken, logout} = {}) {
    return await apiFetch("/leave", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    }, {accessToken, setAccessToken, onUnauthorized: logout})
}

export async function getLeaves(employee_id, {accessToken, setAccessToken, logout} = {}) {
    return await apiFetch(`/leave?employee_id=${employee_id}`, undefined, {accessToken, setAccessToken, onUnauthorized: logout})        
}

export async function getLatestLeaves(employee_id, {accessToken, setAccessToken, logout} = {}) {
    return await apiFetch(`/leave/latest?employee_id=${employee_id}`, undefined, {accessToken, setAccessToken, onUnauthorized: logout})        
}