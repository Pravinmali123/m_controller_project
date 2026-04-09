const mongooge = require('mongoose')
const data = new mongooge.Schema({
image:String,
name:String,
email:String,
task:Number,
})
module.exports = mongooge.model("c_project" , data)