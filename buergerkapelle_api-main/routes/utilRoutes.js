const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Event = require("../models/eventModel");
const config = require("../config/config");
const functions = require("../functions/functions");

const router = express.Router();

router.get("/cpuUsage", cors(), async(req, res) => {
    console.log(functions.currDateTime(), `Route "${config.utilPrefix}/cpuUsage" was called!`);
    var x = await functions.currCPUUsage();
    res.send([{"time" : functions.currDateTime() , "CPU" : x}]);
});

router.get("/memInfo", cors(), async(req, res) => {
    console.log(functions.currDateTime(), `Route "${config.utilPrefix}/memInfo" was called!`);
    var x = await functions.memInfo();
    res.send(x);
});

module.exports = router