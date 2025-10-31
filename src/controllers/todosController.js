const express = require('express');
const router = express.Router();


//라우팅 설정

//로그인한 할일 모든 할일 반환
router.get('/api/todos', (req, res) =>{
    res.json(todos);
});

//특정 할일 반환
router.get('/api/todos/:id', (req, res)=>{
    const todoId = parseInt(req.params.id);
    const todo = todos.find(todo => todo.id === todoId);

    if(todo){
        res.json(todo);
    }else{
        res.status(404).json({error: '할일을 찾을 수 없습니다.'});
    }
});

//할일 추가
router.post('/api/todos', (req, res)=>{
    const newTodo = req.body;
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

//할일 수정
router.put('/api/todos/:id', (req, res)=>{
    const todoId = parseInt(req.params.id);
    const todo = todos.find(todo => todo.id === todoId);

    if(todo){
        todo.title = req.body.title;
        res.json(todo);
    }else{
        res.status(404).json({error: '할일을 찾을 수 없습니다.'});
    }
});

//할일 삭제
router.delete('/api/todos/:id', (req, res)=>{
    const todoId = parseInt(req.params.id);
    const todoIndex = todos.findIndex(todo => todo.id === todoId);

    if(todoIndex !== -1){
        todos.splice(todoIndex, 1);
        res.status(204);
    }else{
        res.status(404).json({error: '할일을 찾을 수 없습니다.'});
    }
});

module.exports = router;