const mongoose = require('mongoose');

const schema = mongoose.Schema({
    event: String,
    date: Date,
    time: String,
});

module.exports = mongoose.model("Event", schema);