import mongoose from "mongoose";
import express from "express";
//import User from "./models/userSchema.js";
import userRouter from "./route/userRoute.js";
import blogRouter from "./route/blogRoute.js";
import cors from "cors";

const app = express();
const port = 3001;

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true,
}));
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

mongoose
  .connect("mongodb://127.0.0.1:27017/blog")
  .then(() => console.log("Connected!"));

app.get("/", (req, res) => {
  res.send("Readora Backend Running 🚀");
});


app.use("/user", userRouter);
app.use("/blog", blogRouter);


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
