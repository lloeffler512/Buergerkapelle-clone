const jwt = require("jsonwebtoken");
const config = require("../config/authConfig.js");
const db = require("../models/index");
const User = db.user;
const Role = db.role;
const functions = require("../functions/functions");

verifyToken = (req, res, next) => {
  let token = req.headers["x-access-token"];

  if (!token) {
    console.log(functions.currDateTime(), "No token provided!")
    return res.status(400).send({ message: "No token provided!" });
  }

  jwt.verify(token, config.secret, (err, decoded) => {
    if (err) {
      console.log(functions.currDateTime(), "Unauthorized!")
      return res.status(401).send({ message: "Unauthorized!" });
    }
    req.userId = decoded.id;
    next();
  });
};

isAdmin = (req, res, next) => {
  try {
    User.findById(req.userId).exec((err, user) => {
      if (err) {
        res.status(400).send({ message: "Error: Couldn´t find user!" });
        console.log(functions.currDateTime(), err)
        return;
      } else if (user != null) {
        Role.find(
          {
            _id: { $in: user.roles }
          },
          (err, roles) => {
            if (err) {
              res.status(400).send({ message: "Error: Couldn´t find role!" });
              console.log(functions.currDateTime(), err)
              return;
            }
            if (roles != null) {
              for (let i = 0; i < roles.length; i++) {
                if (roles[i].name === "admin") {
                  next();
                  return;
                }
              }
            }

            res.status(401).send({ message: "Admin role is required!" });
            return;
          }
        )
      }
    });
  }
  catch (err) {
    console.log(err)
  }
};

const authJwt = {
  verifyToken,
  isAdmin,
};
module.exports = authJwt;
