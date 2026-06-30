import axios from "axios";
import { API_BASE_URL } from "./config";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});


export const createTheatre = async(value)=>{
    try
    {
    const response = await api.post('/api/theatre/createTheatre',value)
    return response.data
    }
    catch(e)
    {
      console.log(e)
    }
}
export const updateTheatre = async()=>{
    try
    {
    const response = await api.post('/api/theatre/createTheatre')
    return response.data
    }
    catch(e)
    {
      console.log(e)
    }
}

export const getTheatreByOwner  = async(owenerId)=>{
    try
    {
       console.log(owenerId,"owner id")
        const response = await api.get(`/api/theatre/get-theatre-owner/${owenerId}`)
       return response.data
    }
    catch(e)
    {
      console.log(e)
    }
}

export const getAllTheatre  = async()=>{
    try
    {
       console.log(owenerId,"owner id")
        const response = await api.get(`/api/theatre/getAllTheatre`)
       return response.data
    }
    catch(e)
    {
      console.log(e)
    }
}

export const approveTheatre  = async(theatreId)=>{
    try
    {
       const response = await api.post(`/api/theatre/approveTheatre/${theatreId}`)
       return response.data
    }
    catch(e)
    {
      console.log(e)
    }
}

export const blockTheatre  = async(theatreId)=>{
    try
    {
       const response = await api.post(`/api/theatre/blockTheatre/${theatreId}`)
       return response.data
    }
    catch(e)
    {
      console.log(e)
    }
}
