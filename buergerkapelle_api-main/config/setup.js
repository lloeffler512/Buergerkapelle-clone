const functions = require('../functions/functions');
const db = require("../models/index");

//const Role = db.role;
const Role = require("../models/roleModel");

const User = require("../models/userModel");
var bcrypt = require("bcryptjs");

function setup() {
    console.log(functions.currDateTime(), "Initial Setup:")
    initRoles()
}

function initRoles() {
    console.log(functions.currDateTime(), "Setting up roles:")
    Role.estimatedDocumentCount((err, count) => {
        if (!err && count === 0) {
            console.log(functions.currDateTime(), "Createing user role:")
            new Role({
                name: "user"
            }).save(err => {
                if (err) {
                    console.log(functions.currDateTime(), "error", err);
                }
    
                console.log(functions.currDateTime(), "added 'user' to roles collection!");
            });
            console.log(functions.currDateTime(), "Createing admin role:")
            new Role({
                name: "admin"
            }).save(err => {
                if (err) {
                    console.log(functions.currDateTime(), "error", err);
                }
        
                console.log(functions.currDateTime(), "added 'admin' to roles collection!");
            });
            initUsers() 
        } else {
            console.log(functions.currDateTime(), "Roles already Setup!")
            initUsers() 
        }
    });   
}

function initUsers() {
    console.log(functions.currDateTime(), "Setting up Users:")
    const user = new User({
        username: "TestUser",
        password: bcrypt.hashSync("bkbadischl", 8)
    });
    const userRole = ["admin"]

    User.estimatedDocumentCount((err, count) => {
        if (!err && count == 0) {
            console.log(functions.currDateTime(), "Creating TestUser:")
            user.save((err, user) => {
                if (err) {
                    console.log(functions.currDateTime(), err);
                    return;
                }
        
                Role.find(
                    {
                        name: { $in: userRole }
                    },
                    (err, roles) => {
                        if (err) {
                            console.log(functions.currDateTime(), err);
                            return;
                        }
    
                        user.roles = roles.map(role => role._id);
                        user.save(err => {
                            if (err) {
                                console.log(functions.currDateTime(), err);
                                return;
                            }
                            return;
                        });
                    }
                );
            });
            console.log(functions.currDateTime(), "TestUser created!")
        } if(!err && count != 0) {
            console.log(functions.currDateTime(), "Users already exits!")
        } if(err) {
            console.log(functions.currDateTime(), "Error finding Users: ", err)
        }
    })
};

module.exports = {setup}