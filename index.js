const dotenv = require('dotenv');
dotenv.config();

const express=require('express');
const app=express();
const path=require("path");
const multer=require("multer");
const upload = multer({ dest: 'uploads/' })


app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));


app.get('/',(req,res)=>{
    res.send("Welcome to root route");
})

app.get("/resume",(req,res)=>{
    res.render("upload.ejs");
})

app.post("/upload",upload.single("resume"),(req,res)=>{
    console.log(req.file);
    res.send("File uploaded successfully");
})
app.listen(8080,()=>{
    console.log('Server is listening on port 8080');
})