const mongoose = require('mongoose');

const DiseaseSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    solution: { type: String, required: true }
});

module.exports = mongoose.model('Disease', DiseaseSchema);