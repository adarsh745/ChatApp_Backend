const express=require('express')
const route=express.Router()
const imgCreate=require('../controllers/imgUpload')

route.post("/post",imgCreate.CreateImgUpload)
route.get("/get",imgCreate.getImg)

module.exports=route