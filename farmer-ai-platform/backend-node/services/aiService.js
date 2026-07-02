const axios = require("axios");
const FormData = require("form-data");

// Existing function for Crop Prediction (JSON)
async function getPrediction(data) {
    const res = await axios.post("http://localhost:5001/predict_crop", data);
    return res.data;
}

// New function for Disease Detection (Images)
async function getDiseasePrediction(fileBuffer, fileName) {
    const form = new FormData();
    // Wrap the buffer so Flask can read it as a file
    form.append('image', fileBuffer, { filename: fileName });

    const res = await axios.post("http://localhost:5001/predict_disease", form, {
        headers: {
            ...form.getHeaders(),
        },
    });

    return res.data;
}

module.exports = { getPrediction, getDiseasePrediction };