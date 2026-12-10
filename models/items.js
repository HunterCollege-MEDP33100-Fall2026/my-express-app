const mongoose = require('mongoose');

const schema = new mongoose.Schema({
    // define the structure of this collection
    content: String,
    completed: Boolean,
    image_url: String,
    createdAt: Date
});

module.exports = mongoose.model('items', schema);