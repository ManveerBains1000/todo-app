const express = require("express");
const app = express();
const PORT = 4000;
const connectDB = require("./db/connectDb");
require("dotenv").config();
const path = require("path");
const todoRouter = require("./routes/todo.route");
const Todo = require("./models/todo.schema"); 

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use("/todo", todoRouter);

connectDB()
  .then(async () => {
    try {
      await Todo.collection.dropIndex("id_1");  
      console.log("Dropped wrong index id_1");
    } catch (err) {
      console.log("No duplicate id index to drop, all good.");
    }

    app.listen(PORT, () => console.log("Server running on port " + PORT));
  })
  .catch((err) => console.log(err));
