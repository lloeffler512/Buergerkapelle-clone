const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const cors = require('cors');
const fs = require('fs')

const eventRoutes = require('./routes/eventRoutes');
const albumRoutes = require('./routes/albumRoutes');
const contactRoutes = require('./routes/contactRoutes');
const utilRoutes = require('./routes/utilRoutes');
const authRoutes = require('./routes/authRoutes');

const connect = require('./config/connect');
const config = require('./config/config');
const functions = require('./functions/functions');
const setup = require('./config/setup');

//https
const https = require('https')
const http = require('http')

//Connect to MongoDB Atlas
console.log(functions.currDateTime(), "Connecting to MongoDB:");
mongoose.connect(connect.uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => {
        console.log(functions.currDateTime(), "MongoDB Connected!");
        setup.setup();
        init()
    })
    .catch(err => console.log(err));

function init() {
    //Start Express server
    const app = express();

    //Cors
    var corsOptions = {
        //origin: "*",
        "Access-Control-Allow-Origin": "*"
    }

    app.use(cors(corsOptions));

    //Body Parser
    app.use(bodyParser.json());
    app.use(bodyParser.urlencoded({ extended: true }));

    //Routes
    app.use(config.defaultPrefix, [eventRoutes, albumRoutes, contactRoutes]);
    //app.use(config.utilPrefix, utilRoutes);
    app.use(config.authPrefix, authRoutes);

    //https
    const httpServer = http.createServer(app)
    const httpsServer = https.createServer(
        {
            key: fs.readFileSync('key/privkey.pem'),
            cert: fs.readFileSync('key/fullchain.pem'),
        },
        app
    );

    httpServer.listen(config.httpPort, () => {
        console.log(functions.currDateTime(), `HTTP Listening on port ${config.httpPort}`);
    });

    httpsServer.listen(config.port, () => {
        console.log(functions.currDateTime(), `HTTPS Listening on port ${config.port}`);
    });

    //app.listen(config.port, () => console.log(functions.currDateTime(), `Listening on port ${config.port}`));
}

