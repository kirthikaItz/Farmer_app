const express = require("express")
const router = express.Router()
const axios = require("axios")

router.get("/:city", async(req,res)=>{

try{

const city = req.params.city
const apiKey = "YOUR_API_KEY"

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`

const response = await axios.get(url)

res.json(response.data)

}catch(err){

console.log(err)

res.status(500).json({
error:"Weather not available"
})

}

})

module.exports = router