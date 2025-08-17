const Todo = require("../models/todo.schema");

const createTodo = async (req, res) => {
  try {
    const todo = new Todo({ task: req.body.task });
    await todo.save();
    res.status(201).json(todo);
  } catch (err) {   // <-- include (err) here
    console.error("❌ Error creating todo:", err.message);
    res.status(500).json({ error: err.message });
  }
};

// delete all completed todos
const clearCompleted = async (req, res) => {
  try {
    await Todo.deleteMany({ status: true });
    res.status(200).json({ message: "All completed todos deleted" });
    console.log("All completed todos deleted" );
    
  } catch (error) {
    console.error("❌ Error clearing completed todos:", error);
    res.status(500).json({ error: "Server error while clearing completed todos" });
  }
};


const updateTodo = async (req,res)=>{
  try {
    const {id} = req.params;
    const todo = await Todo.findById(id);
    todo.status = !todo.status;
    await todo.save();
    res.status(200).json({message:"todo status updated"})
  } catch (error) {
    res.status(500).json({message:error.message})
  }
}

const deleteTodo = async (req,res)=>{
  try {
    const {id} = req.params;
    await Todo.findByIdAndDelete(id);
    res.status(200).json({message:"todo deleted successfully"})
  } catch (error) {
    res.status(500).json({message:error.message})
  }
}

const getAllTodo = async (req,res)=>{
  try {
    const todos = await Todo.find();
    res.status(200).json({todos})
  } catch (error) {
    res.status(500).json({message:error.message})
  }
}

const searchTodos = async (req,res)=>{
  try {
    const {search} = req.query;
    const matchedTodos = await Todo.find({task:{$regex:search,$options:"i"}});
    res.status(200).json({todos:matchedTodos});
  } catch (error) {
    res.status(500).json({message:error.message})
  }
}

const editTodo = async(req,res)=>{
  try {
    const {task} = req.body;
    const {id} = req.params;
    const result = await Todo.updateOne({_id:id},{task:task});
    res.status(200).json({result});
  } catch (error) {
    res.status(500).json({message:error.message});
  }
}

const filterTodo = async(req,res)=>{
  try {
    const {filter} = req.query;

    if(!filter){
      throw new Error("filter is required");
    }

    if(filter == "all"){
      let todos = await Todo.find();
      return res.status(200).json({todos})
    }
    let todos = await Todo.find({status:filter=="active"?true:false});
    return res.status(200).json({todos})
  } catch (error) {
    res.status(500).json({message:error.message})
  }

}
module.exports = {createTodo,updateTodo,deleteTodo,getAllTodo,filterTodo
  ,searchTodos,editTodo,clearCompleted};