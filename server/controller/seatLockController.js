const seatLock = require("../model/seatLock")
const showModel = require("../model/showModel")


const creatLock = async (req,res)=>{

    try
    {
     const data = new seatLock(req.body)
     await data.save()
     res.status(200).json({
        success:true,
        data:data
     })
    }
    catch(e)
    {
        res.status(500).json({
            success:false,
            message:"Something went wrong"
         })
    }
}

const getLockData = async (req,res)=>{
    try
    {
  
        const id = req.params.id;
         
        const data = await seatLock.find({
          show: id,
          expiresAt: {
            $gt: new Date()
          }
        });
        res.status(200).json({
            success:true,
            data:data
        })
    }
    catch(e)
    {
        console.log(e)
        res.status(500).json({
            success:false,
            message:"Something went wrong"
        })

    }
}

const getLockDataById = async (req,res)=>{
    try
    {
        const id = req.params.id;
        const data = await seatLock.findById(id).populate('show')
        res.status(200).json({
            success:true,
            data:data
        })
    }
    catch(e)
    {
        console.log(e)
        res.status(500).json({
            success:false,
            message:"Something went wrong"
        })

    }
}

const deleteLock  = async (req,res)=>{
    try
    {
    const lockid = req.params.id   
    const response = await seatLock.deleteOne(lockid)
    res.status(200).json({
        success:true,
        message:"seat lock deleted successfuly"
    })
    }
    catch(e)
    {
     console.log(e)
     res.status(500).json({
        success:false,
        message:"Something went wrong , lock does not get deleted"
    })
    }
}
module.exports = {creatLock,getLockData,deleteLock,getLockDataById}