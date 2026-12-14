const config = require("../config/authConfig");
const db = require("../models/index");
const User = db.user;
const Role = db.role;

var jwt = require("jsonwebtoken");
var bcrypt = require("bcryptjs");

const functions = require("../functions/functions");
const { exec } = require("node-os-utils");

exports.signup = async (req, res, next) => {
  const user = new User({
    username: req.body.username,
    password: bcrypt.hashSync(req.body.password, 8),
  });
  user.save((err, user) => {
    if (err) {
      console.log(functions.currDateTime(), err);
      return;
    }

    if (req.body.roles) {
      Role.find(
        {
          name: { $in: req.body.roles }
        },
        (err, roles) => {
          if (err) {
            console.log(functions.currDateTime(), err);
            res.status(400).send({ message: "Error: Couldn´t find role!" })
            return;
          }

          user.roles = roles.map(role => role._id);
          user.save(err => {
            if (err) {
              console.log(functions.currDateTime(), err);
              res.status(500).send({ message: "Error saving role!" })
              return;
            }
            return;
          });
        }
      );
    } else {
      Role.findOne({ name: "user" }, (err, role) => {
        if (err) {
          console.log(functions.currDateTime(), err);
          res.status(400).send({ message: "Error: Couldn´t find role!" })
          return;
        }

        user.roles = [role._id];
        user.save(err => {
          if (err) {
            console.log(functions.currDateTime(), err);
            res.status(500).send({ message: "Error saving user!" })
            return;
          }

          return;
        });
      });
    }
    res.status(200).send({ message: "User created!" })
    next()
  });
};

exports.signin = async (req, res, next) => {
  User.findOne({
    username: req.body.username
  })
    .populate("roles", "-__v")
    .exec((err, user) => {
      if (err) {
        console.log(functions.currDateTime(), err);
        res.status(500).send({ message: "An error occured!" })
        return;
      }

      if (!user) {
        console.log(functions.currDateTime(), "Username or password invalid!")
        res.status(400).send({ message: "User invalid!" })
        return ("User not found!");
      }

      var passwordIsValid = bcrypt.compareSync(
        req.body.password,
        user.password
      );

      if (!passwordIsValid) {
        console.log(functions.currDateTime(), "Invalid Password!")
        res.status(400).send({ message: "Username or password invalid!" })
        return "Invalid Password!";
      }

      var token = jwt.sign({ id: user.id }, config.secret, {
        expiresIn: 3600 // How long the token is valid (86400 = 24h in s)
      });

      var authorities = [];

      for (let i = 0; i < user.roles.length; i++) {
        authorities.push("ROLE_" + user.roles[i].name.toUpperCase());
      }
      var obj = {
        id: user._id,
        username: user.username,
        roles: authorities,
        accessToken: token
      };
      res.status(202).send(obj)
      next(obj)
    });
};