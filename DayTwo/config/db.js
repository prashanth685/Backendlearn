const mongoose = require("mongoose");
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.info("MongoDB is connected");
  } catch (error) {
    console.error("MongoDB is DisConnected");
  }
};
module.exports = connectDB;
