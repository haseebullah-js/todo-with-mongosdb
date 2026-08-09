const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Todo = require("./models/Todo");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((error) => {
        console.log("MongoDB Error:", error.message);
    });

app.get("/", (req, res) => {
    res.send("Todo API Working");
});

app.get("/todos", async (req, res) => {
    try {
        const todos = await Todo.find().sort({ createdAt: -1 });
        res.json(todos);
    } catch (error) {
        res.status(500).json({
            error: "Failed to get todos"
        });
    }
});

app.post("/todos", async (req, res) => {
    try {
        const { title, description } = req.body;

        if (!title) {
            return res.status(400).json({
                error: "Title is required"
            });
        }

        const todo = new Todo({
            title,
            description: description || "",
            completed: false
        });

        const savedTodo = await todo.save();
        res.status(201).json(savedTodo);
    } catch (error) {
        res.status(500).json({
            error: "Failed to create todo"
        });
    } })