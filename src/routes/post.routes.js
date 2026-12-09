const express = require("express");

const routes = express.Router();


routes.post("/create", (req, res) => {
    console.log(req.body);
    console.log(req.cookies);
    res.send("Post created successfully");
})
module.exports = routes;