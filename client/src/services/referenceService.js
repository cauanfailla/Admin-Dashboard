import { apiFetch } from "../services/api"

export async function getPositions(token) {
    return await apiFetch(`/position`, undefined, token)        
}