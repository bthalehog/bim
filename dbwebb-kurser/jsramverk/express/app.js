/**
 * My app
 */

require('dotenv').config();

const connect = require('./src/connect.mjs');
const database = require('./src/databaseConnection.mjs');
const databaseOperations = require('./src/databaseOperations.mjs');

const express = require("express");
const cors = require('cors'); // Use cross origin resourse sharing

// Route usage
const index = require('./routes/index.js');
const hello = require('./routes/hello.js');
const refactoring = require('./routes/refactoring.js')

const port = process.env.PORT || 1337; // Get port from .env or else 1337, alt local host: const dsn =  process.env.DBWEBB_DSN || "mongodb://localhost:27017/mumin";
const app = express();

app.use(express.json()); // Parses xml and json
app.use(cors()); // Use cross origin resourse sharing

// Middleware for all routes
app.use((req, res, next) => {
    console.log(req.method);
    console.log(req.path);
    next();
});

// Route usage
app.use('/', index);
app.use('/hello', hello);
app.use('/refactoring', refactoring);

// Hide log if test
const morgan = require('morgan');
const { MongoDBCollectionNamespace } = require('mongodb');

if (process.env.NODE_ENV !== 'test') {
    app.use(morgan('combined'));
}


// API_ROUTES: GET, PUT, POST, DELETE
app.get("/user", (req, res) => {
    const data = {
        data: {
            msg: "GET-request for /user route!"
        }
    };

    res.json(data);
});

app.post("/user", (req, res) => {
    const data = {
        data: {
            msg: "POST-request for /user route!"
        }
    };

    res.json(data);
});

app.put("/user", (req, res) => {
    const data = {
        data: {
            msg: "PUT-request for /user route!",
            user: req.body
        }
    };

    res.json(data);
});

app.delete("/user", (req, res) => {
    const data = {
        data: {
            msg: "DELETE-request for /user route!"
        }
    };

    res.json(data);
});

// Error handling
app.use((req, res, next) => {
    var err = new Error("Not found");
    err.status = 404;
    next(err);
});

app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    res.status(err.status || 500).json({
        "errors": [
            {
                "status": err.status,
                "title": err.message,
                "detail": err.message
            }
        ]
    });  
});

app.listen(port, () => console.log(`Example API listening on port ${port}`));
