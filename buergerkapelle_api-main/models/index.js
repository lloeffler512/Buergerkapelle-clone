const mongoose = require('mongoose');
mongoose.Promise = global.Promise;

const db = {};

db.mongoose = mongoose;

db.user = require("./userModel");
db.role = require("./roleModel");
db.event = require("./eventModel");
db.contact = require("./contactModel");

db.ROLES = ["user", "admin",];

module.exports = db;
