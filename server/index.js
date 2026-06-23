const express = require('express')
const connectDb = require('./dbConfig')
const app = express()
const {userRouter} = require('./routers/userRouter')
const dotEnv  = require('dotenv')

dotEnv.config()
app.use(express.json())
app.use('/api/v1',userRouter)

app.listen(8081,(req,res)=>{
    console.log("Server started at port 8081")
    
})


connectDb()
