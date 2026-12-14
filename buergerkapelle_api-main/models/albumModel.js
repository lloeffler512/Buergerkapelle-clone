const mongoose = require('mongoose');

const schema = mongoose.Schema({
    src: String,
    link: String,
    desc: String,
    date: Date, 
});

module.exports = mongoose.model("Album", schema);