import axios from "axios"
import { API_BASE_URL } from "./config"

const api = axios.create({
    baseURL:API_BASE_URL,
    withCredentials:true
})

export const createBooking = async (value)=>{
 try
 {
   const response = await api.post('/api/userBooking/createBooking',value)
   return response.data
 }
 catch(e)
 {
    console.log(e)
 } 
}


