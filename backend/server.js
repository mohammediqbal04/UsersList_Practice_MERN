import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import userRoutes from "./routes/userRoutes.js";
// dotenv.config();

const app = express();
const PORT =  5000;

app.use(cors({
  origin: '*',
  // origin: [
    // 'http://localhost:5173',
    // 'http://localhost:5000'
  // ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}));
app.use(express.json());

app.use("/api/users", userRoutes);

mongoose.connect("mongodb://localhost:27017/my-db ")
  .then(() => 
    console.log("Connected to MongoDB"))
  .catch((error) => 
    console.log("Error connecting to MongoDB:", error))

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
