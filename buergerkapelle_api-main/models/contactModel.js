const mongoose = require('mongoose');
const { stringify } = require('nodemon/lib/utils');

const schema = mongoose.Schema({
    title: String,
    name: String,
    tel: String,
    email: String,
});

module.exports = mongoose.model("Contact", schema);