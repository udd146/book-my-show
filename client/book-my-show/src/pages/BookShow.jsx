import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getShowById } from '../calls/showCall'
import SeatLayout from '../components/booking/SeatLayout'
import MovieShow from '../components/booking/MovieShow'

const BookShow = () => {
    const param = useParams()
    const [show,setShow] = useState([])
    useEffect(()=>{
      getShowDetails()
    },[])

    const getShowDetails = async ()=>{
        try
        {
         const response = await getShowById(param.id)
         console.log(response.data)
         setShow(response.data)
        }
        catch(e)
        {
         console.log(e)
        }
    }

  return (
    <div>
       <MovieShow show={show} />
       <SeatLayout show={show} getShowDetails={getShowDetails} />
    </div>
  )
}

export default BookShow