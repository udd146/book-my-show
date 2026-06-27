const express = require('express')
const movieModel = require('../model/movieModel')
const { getAllMovies, getMovie, createMovie, updateMovie, deleteMovie } = require('../controller/movieController')

const movieRouter = express.Router()

movieRouter.get('/getAllMovies',getAllMovies)

movieRouter.get('/getMovie/:id',getMovie)

movieRouter.post('/createMovie',createMovie)

movieRouter.put('/updateMovie',updateMovie)

movieRouter.delete('/deleteMovie/:id',deleteMovie)



module.exports = movieRouter

