import axios from "axios";
import { API_BASE_URL } from "./config";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

export const getAllMovies = async () => {
  try {
    const response = await api.get("api/movie/getAllMovies");
    return response.data;
  } catch (e) {
    console.log(e);
  }
};

export const getSingleMovie = async (id)=>{
    try
    {
    const response = await api.get(`api/movie/getMovie/${id}`)
    return response.data;
    }
    catch(e)
    {

    }
}

export const createMovie  = async (value)=>{
    try{
     const response = await api.post("api/movie/createMovie",value)
     return response.data
    }
    catch(e)
    {
    console.log(e)
    }
}

export const updateMovie = async (value)=>{
    try{
        const response = await api.put("api/movie/updateMovie",value)
        return response.data
       }
       catch(e)
       {
       console.log(e)
       } 
}

export const deleteMovie = async (id)=>{
    try{
        const response = await api.delete(`/api/movie/deleteMovie/${id}`)
        return response.data
       }
       catch(e)
       {
       console.log(e)
       }   
}