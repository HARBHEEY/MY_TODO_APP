const express = require('express');
const {getAllTodos, getOneTodo, createTodo, updateTodo, deleteTodo} = require('../controller/todoController')

const router = express.Router()

router.get('/get-todos', getAllTodos);
router.get('/:id', getOneTodo)
router.post('/create-todos', createTodo)
router.patch('/update-todos/:id', updateTodo)
router.delete('/delete-todos/:id', deleteTodo)

module.exports = router;