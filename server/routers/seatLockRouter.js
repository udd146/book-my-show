const express = require('express')
const { creatLock, getLockData, deleteLock, getLockDataById } = require('../controller/seatLockController')

const seatLockRouter = express.Router()


seatLockRouter.post('/createLock',creatLock)

seatLockRouter.get('/getLock/:id',getLockData)

seatLockRouter.delete('/deleteLock/:id',deleteLock)

seatLockRouter.get('/getLockById/:id',getLockDataById)


module.exports = seatLockRouter