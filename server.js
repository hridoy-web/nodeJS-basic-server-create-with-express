// NO:01 - Express server create
const express = require('express');

// No: 02 - Server Data save in app variable
const app = express();

// N0: 04 - Get Api Create
app.get("/", (req, res) => {
    res.send("Hello Mistu Dey")
})

// create a another route
app.get("/about", (req, res) => {
    res.send("This is a about page")
})

// NO: 03 - Express server Start
app.listen(3000, () => {
    console.log("server is runing fine");
})          