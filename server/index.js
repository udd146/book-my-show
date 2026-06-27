const express = require('express')
const connectDb = require('./dbConfig')
const app = express()
const {userRouter} = require('./routers/userRouter')
const dotEnv  = require('dotenv')
const cors =require('cors')
const cookieParser = require('cookie-parser');
const  movieRouter = require('./routers/movieRouter')
const errorHandler = require('./midldewares/errorhandler')

// const cookie = require('cookies')
 
app.use(cors({
    origin: true,
    credentials: true,
    
}));

// app.options("*", cors({
//     origin: "http://localhost:5173",
//     credentials: true,
// }));
// app.use(cors())
dotEnv.config()
app.use(express.json())
//by using credentail we are verifying server to pass the cookies

app.use(cookieParser());
// app.use(cookie())
debugger
app.use('/api/v1',userRouter)
app.use('/api/movie',movieRouter)
app.use(errorHandler);

app.listen(8081,(req,res)=>{
    console.log("Server started at port 8081")
    
})


connectDb()


