import axios from "axios";

const API_URL = "http://localhost:8080/process";

export const getProcesses = () => axios.get(API_URL);

export const createProcess = (process) => axios.post(API_URL, process);

export const deleteProcess = (id) => axios.delete(`${API_URL}/${id}`);