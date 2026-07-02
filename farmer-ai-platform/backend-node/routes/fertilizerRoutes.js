const express = require("express")
const router = express.Router()

router.post("/suggest",(req,res)=>{

const {N,P,K,crop} = req.body

let fertilizer = "NPK Fertilizer"

if(N < 50){
fertilizer = "Urea"
}
else if(P < 40){
fertilizer = "DAP"
}
else if(K < 40){
fertilizer = "MOP"
}

res.json({
fertilizer: fertilizer
})

})

module.exports = router