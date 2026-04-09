const express = require('express')
const app = express()

const mongooge = require('mongoose')
mongooge.connect('mongodb://localhost:27017/student')
.then(()=>{
console.log('mongooge connected');
})
.catch((err)=>{
console.log(err);
})

const uc = require("./controller/user")
app.get("/", uc.mainpage)
app.get("/creatdata", uc.creatpage)
app.get("/deletedata/:id", uc.delpage)
app.get("/updata/:id", uc.uppage)
app.get("/searchdata", uc.srdata)

app.listen(3300)