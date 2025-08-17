const express = require("express");
const { createTodo, updateTodo, searchTodos,filterTodo, getAllTodo, deleteTodo, editTodo,clearCompleted } = require("../controllers/todo.controller");
const router = express.Router();
router.post("/create",createTodo);

router.get("/search",searchTodos);

router.get("/filter",filterTodo);

router.get("/all",getAllTodo);

router.put("/update/:id",updateTodo);

router.delete("/delete/:id",deleteTodo);

router.put("/edit/:id",editTodo);

router.delete("/clear",clearCompleted);

module.exports = router;

