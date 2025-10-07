const mongoose=require('mongoose')
const schema=mongoose.Schema({
    username:String,
    email:String,
    password:String,
    phone:Number
})
const userData=mongoose.model('users',schema)
module.exports=userData