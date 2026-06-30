const express = require('express')
const { createTheatre, getTheatreByOwner, getAllTheatre, approveTheatre, blockTheatre } = require('../controller/theatreController')

 
 const theatreRouter = express.Router()

// theatreRouter.get('/getAllMovies',getAllMovies)

// theatreRouter.get('/getMovie/:id',getMovie)

theatreRouter.post('/createTheatre',createTheatre)

theatreRouter.get('/get-theatre-owner/:id',getTheatreByOwner)
theatreRouter.get('/getAllTheatre',getAllTheatre)
theatreRouter.post('/approveTheatre/:id',approveTheatre)
theatreRouter.post('/blockTheatre/:id',blockTheatre)
// theatreRouter.put('/updateMovie',updateMovie)

// theatreRouter.delete('/deleteMovie/:id',deleteMovie)



module.exports = theatreRouter

