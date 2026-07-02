const express = require("express")
const router = express.Router()

const cropController = require("../controllers/cropController")

router.post("/predict",cropController.predictCrop)

module.exports = router