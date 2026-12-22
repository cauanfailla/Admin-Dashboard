import { apiFetch } from "../../../services/api";

export async function createEmployee(data, {accessToken, setAccessToken, logout} = {}) {
    return await apiFetch("/employee", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    }, {accessToken, setAccessToken, onUnauthorized: logout})
}

export async function getEmployee(id, {accessToken, setAccessToken, logout} = {}) {
    return await apiFetch(`/employee/${id}`, undefined, {accessToken, setAccessToken, onUnauthorized: logout})
}

export async function updateEmployee(data, id, {accessToken, setAccessToken, logout} = {}) {
    return await apiFetch(`/employee/${id}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    }, {accessToken, setAccessToken, onUnauthorized: logout})
}

export async function deleteEmployee(id, {accessToken, setAccessToken, logout} = {}) {
    return await apiFetch(`/employee/${id}`, {
        method: "DELETE"
    }, {accessToken, setAccessToken, onUnauthorized: logout})
}