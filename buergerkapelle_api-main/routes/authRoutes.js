const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const setup = require('../config/setup');

const { verifySignUp, authJwt } = require("../auth");
const controller = require("../controllers/authController");

const utilFunctions = require("../functions/functions");
const config = require("../config/config");
const { setRandomFallback } = require("bcryptjs");

const { verifyToken } = require("../auth/authJWT");

const User = require("../models/userModel");
const Role = require("../models/roleModel");
const { route } = require("express/lib/application");

const router = express.Router();

router.use(function (req, res, next) {
    res.header(
        "Access-Control-Allow-Headers",
        "x-access-token, Origin, Content-Type, Accept"
    );
    next();
});

router.post("/signup", cors(),
    [
        authJwt.verifyToken,
        authJwt.isAdmin,
        verifySignUp.checkDuplicateUsername,
        verifySignUp.checkRolesExisted
    ],
    (req, res, next) => {
        console.log(utilFunctions.currDateTime(), `Route "${config.authPrefix}/signup" was called!`);
        controller.signup(req, res, next)
    }
);

router.post("/signin", cors(), (req, res, next) => {
    console.log(utilFunctions.currDateTime(), `Route "${config.authPrefix}/signin" was called!`);
    controller.signin(req, res, next);
});

router.get("/verify", cors(), [authJwt.verifyToken], async (req, res) => {
    console.log(utilFunctions.currDateTime(), `Route "${config.authPrefix}/verify" was called!`);
    res.status(200).send({ message: "Validation sucessful!" })
});

router.get("/roles", cors(), [authJwt.verifyToken, authJwt.isAdmin], async (req, res) => {
    console.log(utilFunctions.currDateTime(), `Route "${config.authPrefix}/roles" was called!`);
    try {
        const roles = await Role.find()
        var roleArray = []
        for (let i = 0; i < roles.length; i++) {
            roleArray.push(roles[i].name)
        }
        res.send(roleArray)
    } catch (err) {
        console.log(utilFunctions.currDateTime(), err);
        res.status(500).send({ message: "Error getting roles!" });
    }
});

router.get("/users", cors(), [authJwt.verifyToken, authJwt.isAdmin], async (req, res) => {
    console.log(utilFunctions.currDateTime(), `Route "${config.authPrefix}/users" was called!`);
    try {
        const users = await User.find()
        const userData = []

        for (x in users) {
            userData.push({
                "id": users[x].id,
                "username": users[x].username,
                "roles": (await utilFunctions.getRoleNameFromId(users[x].roles)),
            })
        }
        res.send(userData)
    } catch (err) {
        console.log(utilFunctions.currDateTime(), err);
        res.status(500).send({ message: "Error getting users!" });
    }
});

router.post("/deleteUser", [authJwt.verifyToken, authJwt.isAdmin], cors(), async (req, res) => {
    console.log(utilFunctions.currDateTime(), `Route "${config.defaultPrefix}/deleteUser" was called!`);
    if (await utilFunctions.getUserIdFromToken(req) == req.body.id) {
        console.log(utilFunctions.currDateTime(), "You can´t delete yourself!")
        res.status(500).send({ message: "You can´t delete yourself!" });
    } else {
        try {
            await User.deleteOne({ _id: mongoose.Types.ObjectId(req.body.id) })
                .then(() => {
                    console.log(utilFunctions.currDateTime(), "User: " + req.body.id + " deleted!")
                    setup.setup()
                    res.status(200).send({ message: "User deleted!" });
                })
        } catch (err) {
            console.log(utilFunctions.currDateTime(), "Error deleting user: " + req.body.id + "!")
            res.status(500).send({ message: "Error deleting user!" });
            res.send({ error: err });
        }
    }
})

module.exports = router