import { API } from "../config/APIConfig"
import { PROJECTS, JOIN_PROJECT } from "../constants/Endpoints"



export const getAllProjectsAPI = async () => {
    return await API.get(PROJECTS, {});
}


export const createProjectAPI = async (payload) => {
    return await API.post(PROJECTS, {
        body: payload
    });
}

export const joinProjectAPI = async (payload) => {
    return await API.post(JOIN_PROJECT, {
        body: payload
    });
}

