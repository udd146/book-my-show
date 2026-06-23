const userModel = require('../model/userModel')
const bcrypt = require('bcrypt');
const userRegister = async (req,res)=>{
  const {email,password,name} = req.body
 try
 {
    const isEmailExist = await userModel.findOne({email:email})
    if(isEmailExist)
    {
        res.status(200).json({
            message:"User Already exist"
        })
    }
    else
    {
        const saltRounds = 10;
        bcrypt.hash(password, saltRounds, function(err, hash) {
            const data = {
                name:name,
                email:email,
                password:hash
            }
            console.log(data)
           const newUser = new userModel(data)
           newUser.save()
          res.status(200).json({
            message:"User Created Successfully",
            data:newUser
          })    
        });  

    }
 }
 catch(e)
 {
    res.status(400).json({
        message:e
    })
 }
}


module.exports ={userRegister}