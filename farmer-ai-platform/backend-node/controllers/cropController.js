const axios = require("axios")

exports.predictCrop = async (req,res)=>{

try{

const response = await axios.post(
"http://127.0.0.1:5001/predict",
req.body
)

console.log("AI RESPONSE:",response.data)

res.json({
recommended_crop: response.data.prediction
})

}catch(err){

console.log(err)

res.status(500).json({
error:"Prediction failed"
})

}

}