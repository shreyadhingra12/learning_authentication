const express = require("express");

const routes = express.Router();


routes.post("/create", (req, res) => {
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Unauthorized"
        })
    }


    res.send("Post created successfully");
})
module.exports = routes;