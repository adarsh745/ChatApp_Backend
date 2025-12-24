const express=require('express')
const route=express.Router()
const getUser=require('../controllers/getUsers.controller')
const ProtectedRoutes=require('../midilwares/protected')
const { findById } = require('../models/users.models')


route.get('/getUsersExpet',ProtectedRoutes,getUser.getUsersExpetCurrent)
route.get('/getAllUser',getUser.getAllUsers)




module.exports=route