const mongoose=require('mongoose')
const schema=mongoose.Schema({
    productTitle:String,
    productDescription:String,
    status:String,
    imageUrl:String,
})
const productData=mongoose.model('products',schema)
module.exports=productData