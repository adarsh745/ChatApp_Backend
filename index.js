const mongoose = require("mongoose");
const autRouter = require("./routes/auth.rout");
const cookieParser = require("cookie-parser");
const bodyParser = require("body-parser");
const express = require("express");
const getUser = require("./routes/getUsers.route");
const messageRoute = require("./routes/message.route");
const img = require("./routes/imgRoutes");
const cors = require("cors");
const fileUpload = require("express-fileupload");
const app = express();
app.use(bodyParser.json());
app.use(bodyParser.json({ limit: "50mb" })); // Change 50mb to the desired size
app.use(bodyParser.urlencoded({ limit: "50mb", extended: true }));
const multer = require("multer");
const connectDB = require("./config/db");
const upload = multer();
const config = require("dotenv");
app.use(express.json());
app.use(cookieParser());
// app.use(bodyParser.urlencoded({ extended: false }));

app.use(
  cors({
    origin: ["http://localhost:5173","http://localhost:5175"],
    credentials: true,
  })
);

// app.use(express.limit(100000000));

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
  })
);

config.config();

connectDB();

const PORT = 5000;

app.use("/auth", autRouter);
app.use("/users", getUser);
app.use("/msg", messageRoute);
app.use("/img", img);

app.listen(PORT, (req, res) => {
  try {
    console.log("The app running on port no 5000");
  } catch (err) {
    console.log(err, "The error in the app listen ");
  }
});
