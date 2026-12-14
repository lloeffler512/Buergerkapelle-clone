const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Album = require("../models/albumModel");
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
router.get("/albums", cors(), async (req, res) => {
    console.log(functions.currDateTime(), `Route "${config.defaultPrefix}/albums" was called!`);
    try {
        const albums = await Album.find()
        res.send(albums)
    } catch (err) {
        res.status(500).send({ message: "Error getting Albums!" })
        console.log(functions.currDateTime(), err);
    }

});

router.post("/addAlbum", [authJwt.verifyToken], cors(), async (req, res, next) => {
    console.log(functions.currDateTime(), `Route "${config.defaultPrefix}/addAlbum" was called!`);
    try {
        const album = new Album({
            src: req.body.src,
            link: req.body.link,
            desc: req.body.desc,
            date: req.body.date,
        });
        await album.save();
        res.status(200).send(album);
    } catch (err) {
        res.status(500).send({ message: "Error creating Album!" })
        console.log(functions.currDateTime(), err);
    }
});

router.post("/editAlbum", [authJwt.verifyToken], cors(), async (req, res) => {
    console.log(functions.currDateTime(), `Route "${config.defaultPrefix}/editAlbum" was called!`);
    try {
        const album = await Album.findOne({ _id: req.body.id });

        if (req.body.src) {
            album.src = req.body.src
        }
        if (req.body.link) {
            album.link = req.body.link
        }
        if (req.body.desc) {
            album.desc = req.body.desc
        }
        if (req.body.date) {
            album.date = req.body.date
        }

        await album.save();
        res.status(200).send(album);
    } catch (err) {
        res.status(500);
        res.send({ error: "Post doesn't exist!" });
    }
});

router.post("/deleteAlbum", [authJwt.verifyToken], cors(), async (req, res) => {
    console.log(functions.currDateTime(), `Route "${config.defaultPrefix}/deleteAlbum" was called!`);
    try {
        await Album.deleteOne({ _id: mongoose.Types.ObjectId(req.body.id) });
        res.status(200).send();
    } catch (err) {
        res.status(500).send({ message: "Error deleting Album!" });
    }
})

module.exports = router