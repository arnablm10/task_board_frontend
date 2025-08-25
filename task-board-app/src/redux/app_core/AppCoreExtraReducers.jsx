import { initializeProjects } from "./AppCoreReducers";
import { createProject, getAllProjects, joinProject } from "./AppCoreThunks";

export const getAllProjectsExtraReducer = builder => {
    builder
    .addCase(getAllProjects.fulfilled, initializeProjects)
}

export const createProjectExtraReducer = builder => {
    builder
    .addCase(createProject.fulfilled, initializeProjects)
}

export const joinProjectExtraReducers = builder => {
    builder
    .addCase(joinProject.fulfilled, initializeProjects)
}