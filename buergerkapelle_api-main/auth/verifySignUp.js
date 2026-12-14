const db = require("../models/index");
const ROLES = db.ROLES;
const User = db.user;

const functions = require("../functions/functions");

checkDuplicateUsername = (req, res, next) => {
  // Username
  User.findOne({
    username: req.body.username
  }).exec((err, user) => {
    if (err) {
      return res.status(500).send({ message: "An error occured!" });
    }

    if (user) {
      return res.status(400).send({ message: "Username is already in use!" });
    }
    next();
  });
};

checkRolesExisted = (req, res, next) => {
  if (req.body.roles) {
    for (let i = 0; i < req.body.roles.length; i++) {
      if (!ROLES.includes(req.body.roles[i])) {
        return res.status(400).send({ message: `Failed! Role ${req.body.roles[i]} does not exist!` });
      }
    }
  }
  next();
  return;
};

const verifySignUp = {
  checkDuplicateUsername,
  checkRolesExisted,
};

module.exports = verifySignUp;