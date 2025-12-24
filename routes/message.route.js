const express=require('express')
const ProtectedRoutes=require('../midilwares/protected')
const messageControler=require('../controllers/messages.controler')

const router=express.Router()

router.get("/:id",ProtectedRoutes,messageControler.getmessages)

router.post("/send/:id",ProtectedRoutes,messageControler.postmesges)

module.exports=router;