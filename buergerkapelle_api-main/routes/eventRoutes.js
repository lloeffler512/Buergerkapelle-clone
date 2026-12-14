const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Event = require("../models/eventModel");
const config = require("../config/config");
const functions = require("../functions/functions");

const { authJwt } = require("../auth/index");

const router = express.Router();

router.use(function (req, res, next) {
    res.header(
        "Access-Control-Allow-Headers",
        "x-access-token, Origin, Content-Type, Accept"
    );
    next();
});

//Get all events
router.get("/events", cors(), async (req, res) => {
    console.log(functions.currDateTime(), `Route "${config.defaultPrefix}/events" was called!`);
    try {
        const events = await Event.find()
        res.status(200).send(events)

        //console.log(events)
    } catch (err) {
        res.status(500).send({ message: "Error getting events!" })
        console.log(err);
    }

});
//
router.post("/addEvent", [authJwt.verifyToken], cors(), async (req, res, next) => {
    console.log(functions.currDateTime(), `Route "${config.defaultPrefix}/addEvent" was called!`);
    try {
        const event = new Event({
            event: req.body.event,
            date: req.body.date,
            time: req.body.time,
        });
        await event.save();
        res.status(200).send(event);
        //console.log(event)
    } catch (err) {
        res.status(500).send({ message: "Error creating event!" })
        console.log(functions.currDateTime(), err);
    }
});

router.post("/editEvent", [authJwt.verifyToken], cors(), async (req, res) => {
    console.log(functions.currDateTime(), `Route "${config.defaultPrefix}/editEvent" was called!`);
    try {
        const event = await Event.findOne({ _id: req.body.id });

        if (req.body.newEvent) {
            event.event = req.body.newEvent
        }
        if (req.body.newDate) {
            event.date = req.body.newDate
        }
        if (req.body.newTime) {
            event.time = req.body.newTime
        }

        await event.save();
        res.status(200).send(event);
        console.log(event)
    } catch (err) {
        res.status(400).send({ error: "Post doesn't exist!" });
    }
});

router.post("/deleteEvent", [authJwt.verifyToken], cors(), async (req, res) => {
    console.log(functions.currDateTime(), `Route "${config.defaultPrefix}/deleteEvent" was called!`);
    try {
        await Event.deleteOne({ _id: mongoose.Types.ObjectId(req.body.id) });
        res.status(200).send({ message: "Event deleted!" });
    } catch (err) {
        res.status(500).send({ message: "Error deleting event!" });
    }
})

module.exports = router