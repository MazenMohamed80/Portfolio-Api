const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require('path')
const cors = require('cors')
const port = 3000;
app.use(cors())
app.use(express.json());
app.use('/files', express.static(path.join(__dirname, 'uploads')));
mongoose
  .connect("mongodb://127.0.0.1:27017/portfolio")
  .then((_) => console.log("Connected Successfully"))
  .catch((err) => console.log(err));
const heroRoute = require("./hero");
const skillRoute = require("./skills");
const workRoute = require("./work");
const projectsRoute = require("./projects");
const educationRoute = require("./education");
const messagesRoute = require("./messages")
app.use("/work", workRoute);
app.use("/hero", heroRoute);
app.use("/skills", skillRoute);
app.use("/projects", projectsRoute);
app.use("/education", educationRoute);
app.use('/messages', messagesRoute)
app.listen(port, (_) => {
  console.log("Link: http://localhost:3000");
});
