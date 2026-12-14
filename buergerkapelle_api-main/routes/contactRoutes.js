const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Contact = require("../models/contactModel");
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
router.get("/contacts", cors(), async (req, res) => {
    console.log(functions.currDateTime(), `Route "${config.defaultPrefix}/contacts" was called!`);
    try {
        const contacts = await Contact.find()
        res.send(contacts)
    } catch (err) {
        res.status(500).send({ message: "Error getting Contacts!" })
        console.log(functions.currDateTime(), err);
    }

});

router.post("/addContact", [authJwt.verifyToken, authJwt.isAdmin], cors(), async (req, res, next) => {
    console.log(functions.currDateTime(), `Route "${config.defaultPrefix}/addContact" was called!`);
    try {
        const contact = new Contact({
            title: req.body.title,
            name: req.body.name,
            tel: req.body.tel,
            email: req.body.email,
        });
        await contact.save();
        res.status(200).send(contact);
    } catch (err) {
        res.status(500).send({ message: "Error creating Contact!" })
        console.log(functions.currDateTime(), err)
    }
});

router.post("/editContact", [authJwt.verifyToken, authJwt.isAdmin], cors(), async (req, res) => {
    console.log(functions.currDateTime(), `Route "${config.defaultPrefix}/editContact" was called!`);
    try {
        const contact = await Contact.findOne({ _id: req.body.id });

        if (req.body.title) {
            contact.title = req.body.title
        }
        if (req.body.name) {
            contact.name = req.body.name
        }
        if (req.body.tel) {
            contact.tel = req.body.tel
        }
        if (req.body.email) {
            contact.email = req.body.email
        }

        await contact.save();
        res.status(200).send(contact);
    } catch (err) {
        res.status(500);
        res.send({ error: "Contact doesn't exist!" });
    }
});

router.post("/deleteContact", [authJwt.verifyToken, authJwt.isAdmin], cors(), async (req, res) => {
    console.log(functions.currDateTime(), `Route "${config.defaultPrefix}/deleteContact" was called!`);
    try {
        await Contact.deleteOne({ _id: mongoose.Types.ObjectId(req.body.id) });
        res.status(200).send();
    } catch (err) {
        res.status(500).send({ message: "Error deleting Contact!" });
        console.log(functions.currDateTime(), err)
    }
})

module.exports = router