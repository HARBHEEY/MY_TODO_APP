const TodoModel = require('../model/todoModel')

const getAllTodos = async (req, res) => {
    try{
        const todos = await TodoModel.find();
        return res.status(200).json({message: "All Todos", data: todos})
    }
    catch(err) {
        return res.status(500).json({message: "Error Fetching AllTodos", error: err.message})
    }
}
const getOneTodo =async (req, res) =>{
    try {
        const getOne = await TodoModel.findById(req.params.id)
        return res
        .status(200)
        .json({message: "Todo fetched successfully", data: getOne })
    } catch (error) {
        return res.status(500).json({message: "Error Fetching Todo", error: err.message})
    }
}
const createTodo = async (req, res) =>{
    try {
        const { title, details} = req.body
        const todo = await TodoModel.create({ title, details})
        return res
        .status(200)
        .json({message: "Todo Crated successfully", data: todo })
    } catch (error) {
         return res.status(500).json({message: "Error Creating Todo", error: err.message})
    }
}
const updateTodo = async (req, res) => {
    try {
        const {id} = req.params;
        const updated_Todo = await TodoModel.findByIdAndUpdate(id, {completed : true}, {new: true})
         return res
        .status(200)
        .json({message: "Todo updated successfully", data: updated_Todo })
    } catch (error) {
        return res.status(500).json({message: "Error updating Todo", error: err.message})
    }
}
const deleteTodo = async (req, res) =>{
    try {
        const delete_Todo = await TodoModel.findByIdAndDelete(req.params.id);
        return res
        .status(200)
        .json({message: "Todo deleted successfully", data: delete_Todo })
    } catch (error) {
        return res.status(500).json({message: "Error deleting Todo", error: err.message})
    }
}
module.exports = {
    getAllTodos,
    getOneTodo,
    createTodo,
    updateTodo,
    deleteTodo
}