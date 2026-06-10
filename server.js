import express from "express";
import cors from "cors" 
const app = express() ; 
import dotenv from 'dotenv'
dotenv.config({ path: '.env' })


const port = process.env.PORT ; 



app.use(cors()) ; 


app.listen(()=>{
    console.log("the app is running on port " , port) ; 
})