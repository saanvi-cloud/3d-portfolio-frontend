import cors from "cors"; 

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const contactRoutes = require("./routes/contactRoutes");

const app = express();
app.use(cors({
  origin: "*", // restriction neeeds to be added later
  methods: ["GET", "POST"],
}));
app.use(express.json());

//  Local MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected (local)"))
  .catch(err => console.error(" MongoDB connection error:", err));

app.use("/api/contact", contactRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
