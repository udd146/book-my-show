const express = require('express')
const connectDb = require('./dbConfig')
const app = express()
const {userRouter} = require('./routers/userRouter')
const dotEnv  = require('dotenv')
const cors =require('cors')
const cookieParser = require('cookie-parser');
const  movieRouter = require('./routers/movieRouter')
const errorHandler = require('./midldewares/errorhandler')
const theatreRouter = require('./routers/theatreRouter')
const showRouter = require('./routers/showRouter')
const userBookingRouter = require('./routers/userBookingRouter')
const seatLockRouter = require('./routers/seatLockRouter')

// const cookie = require('cookies')
 
app.use(cors({
    origin: true,
    credentials: true,
    
}));

 
dotEnv.config()
app.use(express.json())
//by using credentail we are verifying server to pass the cookies

app.use(cookieParser());
// app.use(cookie())
debugger
app.use('/api/v1',userRouter)
app.use('/api/movie',movieRouter)
app.use('/api/theatre',theatreRouter)
app.use('/api/shows',showRouter)
app.use('/api/userBooking',userBookingRouter)
app.use('/api/lockSeat',seatLockRouter)

app.use(errorHandler);

app.listen(8081,(req,res)=>{
    console.log("Server started at port 8081")
    
})


connectDb()


