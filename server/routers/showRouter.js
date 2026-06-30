const express = require('express')
const { createShow, getShowsbyTheatre, getShows, getShowById } = require('../controller/showController')

const showRouter = express.Router()


showRouter.post('/createShow',createShow)

showRouter.get('/get-shows-byTheatre/:id',getShowsbyTheatre)

showRouter.get('/getShows',getShows)

showRouter.get('/getShowById/:id',getShowById)


module.exports=showRouter