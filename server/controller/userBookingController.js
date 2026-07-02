const userBookingModel = require("../model/userBookingModel")

const createBooking = async (req,res)=>{
  try
  {
    const data = new userBookingModel(req.body)
    await data.save()
    res.status(200).json({
        success:true,
        data:data,
        message:"New Theatre Added !!"
  })
    
  }
  catch(e)
  {
    console.log(e)
    res.status(500).json({
        success:false,
        message:"Booking not created , something went wrong!!"
  })
  }
}


module.exports ={createBooking}