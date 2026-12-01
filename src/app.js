const express = require('express');
const authRoutes = require("./routes/auth.routes")
const cokkieParser = require("cookie-parser");


const app = express();
app.use(express.json()); //middleware
app.use(cokkieParser());

app.use("/api/auth", authRoutes)//prefix
module.exports = app;