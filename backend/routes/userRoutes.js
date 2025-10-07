const express=require('express')
const router=express.Router()
const userModel=require('../models/userData')
const jwt=require('jsonwebtoken')

router.use(express.json())
router.use(express.urlencoded({ extended: true }))

router.post("/login", async (req, res) => {
    const user = await userModel.findOne({ email: req.body.email })
    console.log(user)
    if (!user) {
        return res.status(404).send({ message: "user not found" })
    }
    try {
        if (user.password === req.body.password) {
            const payload = { uemail:req.body.email, pwd:req.body.password }
            const token = jwt.sign(payload, "secret")
            res.status(200).send({ message: "Login successful", usertoken: token })
        }
    }
    catch (error) {
        console.error(error)
        res.status(500).send({ message: "Error in server!"})
    }
})
module.exports=router