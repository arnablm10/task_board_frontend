import { createAsyncThunk } from "@reduxjs/toolkit";
import { createProjectAPI, getAllProjectsAPI, joinProjectAPI } from "../../repositories/AppCoreRepository";
import { DEFAULT_API_FAILURE_MESSAGE } from "../../utils/thunkUtils";

export const getAllProjects = createAsyncThunk(
    'appCore/getAllProjects',
    async (payload, thunkAPI) => {
        try {
            return await getAllProjectsAPI();
        } catch (err) {
            return thunkAPI.rejectWithValue(err?.cause || DEFAULT_API_FAILURE_MESSAGE);
        }
    }
)

export const createProject = createAsyncThunk(
    'appCore/createProject',
    async (payload, thunkAPI) => {
        try {
            return await createProjectAPI(payload);
        } catch (err) {
            return thunkAPI.rejectWithValue(err?.cause || DEFAULT_API_FAILURE_MESSAGE);
        }
    }
)

export const joinProject = createAsyncThunk(
    'appCore/joinProject',
    async (payload, thunkAPI) => {
        try {
            return await joinProjectAPI(payload);
        } catch (err) {
            return thunkAPI.rejectWithValue(err?.cause || DEFAULT_API_FAILURE_MESSAGE);
        }
    }
)

