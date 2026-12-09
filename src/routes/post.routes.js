const express = require("express");
const jwt = require("jsonwebtoken");

const routes = express.Router();


routes.post("/create", (req, res) => {
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({
            message: "Unauthorized"
        })
    }

    try{
        jwt.verify(token, process.env.JWT_SECRET)
    }catch(err){
        return res.status(401).json({
            message:"Token is invalid"
        })
    }

    res.send("Post created successfully");
})
module.exports = routes;