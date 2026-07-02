const express = require("express")
const router = express.Router()

router.get("/prices",(req,res)=>{

const data=[

{crop:"Rice",price:"₹2100 / quintal"},
{crop:"Wheat",price:"₹2300 / quintal"},
{crop:"Maize",price:"₹1800 / quintal"}

]

res.json(data)

})

module.exports = router