const express = require("express");
const app = express();
require('dotenv').config();

const port = process.env.PORT || 5000

app.use(express.json());

app.get('/',async (req,res)=>{
    
    return res.status(200).json({
        message : "Server is Good and working properly",
        success : true
    })
})

app.get('/health',async (req,res)=>{
    return res.status(200).json({
        message : "Server is Healthy and working properly",
        success : true
    })
})


app.listen(port,()=>{
    console.log(`Server Started on http://localhost:${port}`)
})