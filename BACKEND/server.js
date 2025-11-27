
const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const dotenv = require("dotenv");

// ✅ Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8070;

// ✅ Middlewares
app.use(cors());
app.use(bodyParser.json());

// ✅ Get MongoDB connection string from .env
const URL = process.env.MONGODB_URL;
console.log("MongoDB URL:", URL); // Debug: Check if it's loading correctly

// ✅ Connect to MongoDB
mongoose.connect(URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});

// ✅ Check connection status
const connection = mongoose.connection;
connection.once("open", () => {
    console.log("✅ MongoDB connection successful");
});


const MelissaRouter = require("./routes/melissas.js")
http://localhost:8070/student
app.use("/melissa",MelissaRouter);

// ✅ Start server
app.listen(PORT, () => {
    console.log(`🚀 Server is up and running on port number ${PORT}`);
});
