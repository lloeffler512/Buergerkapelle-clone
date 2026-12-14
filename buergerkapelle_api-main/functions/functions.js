const config = require("../config/config");
const osu = require('node-os-utils');

const db = require("../models/index");
const Role = db.role;

const jwt = require("jsonwebtoken");
const authConfig = require("../config/authConfig.js");

async function getUserIdFromToken(req) {
    let token = req.headers["x-access-token"];

    if (!token) {
        console.log(currDateTime(), "No token provided!")
    }

    var user = await jwt.verify(token, authConfig.secret, (err, decoded) => {
        if (err) {
            console.log(currDateTime(), "Unauthorized!")
        }
        req.userId = decoded.id;
        return decoded.id
    });
    return user
}

async function getRoleNameFromId(role_id) {
    var allRoleNamesArray = await Role.find(
        {
            _id: { $in: role_id }
        },
        (err) => {
            if (err) {
                res.status(500).send({ message: "An error occured!" });
                console.log(functions.currDateTime(), err)
                return;
            }
        }
    )

    var allRoleNames = ""

    for (let i = 0; i < allRoleNamesArray.length; i++) {
        if (allRoleNamesArray.length == 1) {
            //If the user only has one role
            allRoleNames += allRoleNamesArray[i].name
        } else {
            //If the user has multiple roles
            if (i == allRoleNamesArray.length - 1) {
                allRoleNames += allRoleNamesArray[i].name
            } else {
                allRoleNames += allRoleNamesArray[i].name + ", "
            }
        }
    }

    return allRoleNames
}

function currDateTime() {
    let ts = Date.now();

    let date_ob = new Date(ts);
    let date = date_ob.getDate();
    let month = date_ob.getMonth() + 1;
    let year = date_ob.getFullYear();
    let hours = date_ob.getHours();
    let minutes = date_ob.getMinutes();
    let seconds = date_ob.getSeconds();

    if (config.region = "EU") {
        return (date + ":" + month + ":" + year + " " + hours + ":" + minutes + ":" + seconds);
    }
    if (config.region = "US") {
        return (year + "-" + month + "-" + date + " " + hours + ":" + minutes + ":" + seconds);
    }

}

var cpu = osu.cpu;

async function currCPUUsage() {
    var x = 0;
    await cpu.usage().then(cpuPercentage => {
        x = cpuPercentage
    });
    return (x);
}

var mem = osu.mem;

async function memInfo() {
    var x = [];
    await mem.info().then(info => {
        x = JSON.parse("[" + JSON.stringify(info) + "]");
    });
    return (x);
}

module.exports = { getUserIdFromToken, getRoleNameFromId, currDateTime, currCPUUsage, memInfo };