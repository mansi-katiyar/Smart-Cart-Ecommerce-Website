
import express from "express";
import Product from "../models/Product.js";
const router=express.Router();

router.get("/",async(req,res)=>{
  res.json(await Product.find());
});

router.post("/",async(req,res)=>{
  const p=await Product.create(req.body);
  res.json(p);
});

export default router;
