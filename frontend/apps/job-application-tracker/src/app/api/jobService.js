import axios from "axios";
import { JOBS_ENDPOINT } from "../core/constants/jobConstants";

const jobAPI = axios.create({
  baseURL: JOBS_ENDPOINT,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getAllJobs = async () => {
  try {
    const response = await jobAPI.get("/");
    return response.data;
  } catch (error) {
    console.error("Error fetching jobs:", error);
    throw error;
  }
};

export const createJob = async (jobData) => {
  try {
    const response = await jobAPI.post("/", jobData);
    return response.data;
  } catch (error) {
    console.error("Error creating job:", error);
    throw error;
  }
};

export const updateJob = async (id, jobData) => {
  try {
    const response = await jobAPI.put(`/${id}`, jobData);
    return response.data;
  } catch (error) {
    console.error(`Error updating job ${id}:`, error);
    throw error;
  }
};

export const deleteJob = async (id) => {
  try {
    const response = await jobAPI.delete(`/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error deleting job ${id}:`, error);
    throw error;
  }
};
