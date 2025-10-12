import mongoose from "mongoose";

export const dbConnection = () =>
  mongoose
    .connect(process.env.DBCONNECTION)
    .then(() => {
      console.log("connected successfully to db");
    })
    .catch((error) => {
      console.error("MongoDB connection error:", error.message);
      process.exit(1);
    });
