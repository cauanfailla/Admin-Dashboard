import { apiFetch } from "../../../services/api"

export async function createDepartment(data, {accessToken, setAccessToken, logout} = {}) {
    return await apiFetch("/department", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    },  {accessToken, setAccessToken, onUnauthorized: logout})
}

export async function getDepartments({accessToken, setAccessToken, logout} = {}) {
    return await apiFetch(`/department`, undefined, {accessToken, setAccessToken, onUnauthorized: logout})
}

export async function updateDepartment(data, id, {accessToken, setAccessToken, logout} = {}) {
    return await apiFetch(`/department/${id}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    }, {accessToken, setAccessToken, onUnauthorized: logout})
}

export async function deleteDepartment(id, {accessToken, setAccessToken, logout} = {}) {
   return await apiFetch(`/department/${id}`, {
        method: "DELETE"
    }, {accessToken, setAccessToken, onUnauthorized: logout}) 
}