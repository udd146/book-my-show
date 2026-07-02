
import axios from "axios";
import { API_BASE_URL } from "./config";

const api = axios.create({
    baseURL:API_BASE_URL,
    withCredentials:true
})


export const createShow = async (value)=>{
   try
    {
       const response = await api.post('/api/shows/createShow',value)
       return response.data
    }
    catch(e)
    {
       console.log(e)
    }

}

export const getShowsByTheatre = async (id)=>{
    try
     {
        const response = await api.get(`/api/shows/get-shows-byTheatre/${id}`)
        return response.data
     }
     catch(e)
     {
        console.log(e)
     }
 
 }

 export const getShows = async (value) => {
    try {
      const response = await api.get("/api/shows/getShows", {
        params: value,
      });
  
      return response.data;
    } catch (e) {
      console.log(e);
    }
  };

  export const getShowById = async (id)=>{
   try
     {
        const response = await api.get(`/api/shows/getShowById/${id}`)
        return response.data
     }
     catch(e)
     {
        console.log(e)
     }
  }

  export const updateShow  = async (value) => {
   try
   {
      const response = await api.post(`/api/shows/updateBooking`,value)
      return response.data
      
   }
   catch(e)
   {
    console.log(e)
   }
  }



