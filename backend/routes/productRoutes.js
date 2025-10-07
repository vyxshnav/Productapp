const express = require('express')
const router = express.Router()
const productModel = require('../models/productData')
const jwt=require('jsonwebtoken')

function verifyToken(req,res,next){    //Adding middleware
    let token=req.headers.token
    try{
        if(!token) throw "Unauthorised access"
        let payload=jwt.verify(token,"secret")
        if(!payload) throw "Unauthorised access"
        next()
    }
    catch(error){
        res.json({message:error})
    }
}

router.get('/', async (req, res) => {
    try {
        const data = await productModel.find()
        res.status(200).send(data)
    }
    catch (error) {
        console.error(error)
        res.status(500).send("Data not found")
    }
})

router.post('/add',verifyToken, async (req, res) => {
    try {
        const post = req.body
        const data = await productModel(post).save()
        res.status(200).send({ message: "added to cart", products: data })
    }
    catch (error) {
        console.error(error)
        res.status(500).send("Failed to add to cart")
    }
})

router.put("/update/:id",verifyToken, async (req, res) => {
    try {
        const id = req.params.id;
        console.log(id)
        let updatedPost = await productModel.findByIdAndUpdate(id, req.body, { new: true });
        console.log(updatedPost)
        if (!updatedPost) {
            return res.status(404).send({ message: "product not found" });
        }
        res.status(200).send({ message: "product details updated", data: updatedPost });
    } catch (error) {
        console.error(error);
        res.status(500).send("Failed to update the product details");
    }
});

router.delete('/delete/:id',verifyToken, async (req, res) => {
    try {
        await productModel.findByIdAndDelete(req.params.id);
        res.status(200).send({ message: "product removed" })
    } catch (err) {
        console.error(err)
        res.status(500).send("failed to remove the product")
    }
});

module.exports = router