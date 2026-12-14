const mongoose = require('mongoose');

const schema = mongoose.Schema({
    username: String,
    password: String,
    roles: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Role"
        }
    ]
});

module.exports = mongoose.model("User", schema);