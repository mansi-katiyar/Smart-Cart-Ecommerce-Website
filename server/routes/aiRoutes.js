
import express from "express";
const router=express.Router();

router.post("/chat",(req,res)=>{
  res.json({reply:"AI response working"});
});

export default router;
