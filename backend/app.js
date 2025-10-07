const express=require('express')
const app=express()
const morgan=require('morgan')
const cors = require('cors');
const connectDB=require('./db/connection')
const productRoute=require('./routes/productRoutes')
const userRoute=require('./routes/userRoutes')
require('dotenv').config()
port=process.env.PORT || 3500
connectDB()
app.use(morgan('dev'))
app.use(express.json())
app.use(cors())
app.use('/product',productRoute)
app.use('/user',userRoute)



app.listen(port,()=>{
    console.log(`App is listening at ${port}`)
})