const express = require("express")
const router = express.Router()
const bcrypt = require("bcryptjs")
const User = require("../models/User")

// SIGNUP
router.post("/signup", async (req, res) => {

    const {name, phone, email, country, state, district, password} = req.body

    try {

        const existingUser = await User.findOne({email})

        if(existingUser){
            return res.json({message:"User already exists"})
        }

        const hashedPassword = await bcrypt.hash(password,10)

        const newUser = new User({
            name,
            phone,
            email,
            country,
            state,
            district,
            password: hashedPassword
        })

        await newUser.save()

        res.json({message:"Signup successful"})

    }catch(err){
        res.status(500).json(err)
    }

})


// LOGIN
router.post("/login", async (req,res)=>{

    const {email,password} = req.body

    try{

        const user = await User.findOne({email})

        if(!user){
            return res.json({message:"User not found"})
        }

        const validPassword = await bcrypt.compare(password,user.password)

        if(!validPassword){
            return res.json({message:"Invalid password"})
        }

        res.json({message:"Login successful",user})

    }catch(err){
        res.status(500).json(err)
    }

})

module.exports = router