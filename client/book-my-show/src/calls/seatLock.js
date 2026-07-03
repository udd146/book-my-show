import axios from "axios";
import { API_BASE_URL } from "./config";
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const creatLock = async (value) => {
  try {
    const response = await api.post("/api/lockSeat/createLock", value);
    return response.data;
  } catch (e) {
    console.log(e);
  }
};

export const getLock = async (id) => {
  try {
    const response = await api.get(`/api/lockSeat/getLock/${id}`);
    return response.data;
  } catch (e) {
    console.log(e);
  }
};


export const getLockById = async (id)=>{
    try
    {
     const response = await api.get(`/api/lockSeat/getLockById/${id}`)
     return response.data
    }
    catch(e)
    {
        console.log(e)
    }
}

export const deleteLock = async (id) => {
  try {
    const response = await api.delete(`/api/lockSeat/deleteLock/${id}`);
    return response.data;
  } catch (e) {
    console.log(e);
  }
};
