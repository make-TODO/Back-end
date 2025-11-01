const http = require('http');
const express = require('express');
const router = express.Router();


//라우팅 설정

//로그인한 유저 모든 할일 반환
router.get('/api/todos', (req, res) =>{
    res.json(todos);
});

//특정 할일 반환
router.get('/api/todos/:id', (req, res)=>{
    if(type === 'id'){
        const userId = parseInt(req.params.id);
        const user = users.find(user => user.id === userId);

        if(user){
            res.json(user);
        }else{
            res.status(404).json({error: '사용자를 찾을 수 없습니다.'});
        }
    }
    else if(type === 'name'){

    }
});

//할일 추가
router.post('/api/todos', (req, res)=>{
    const newUser = req.body;
    users.push(newUser);
    res.status(201).json(newUser);
});

//할일 수정
router.put('/api/todos/:id', (req, res)=>{
    if(type === 'id'){
        const userId = parseInt(req.params.id);
        const user = users.find(user => user.id === userId);

        if(user){
            user.name = req.body.name;
            res.json(user);
        }else{
            res.status(404).json({error: '사용자를 찾을 수 없습니다.'});
        }
    }
});

//할일 삭제
router.delete('/api/todos/:type', (req, res)=>{
    if(type == 'id'){
        const userId = parseInt(req.params.id);
        const userIndex = users.findIndex(user => user.id === userId);

        if(userIndex !== -1){
            users.splice(userIndex, 1);
            res.status(204);
        }else{
            res.status(404).json({error: '사용자를 찾을 수 없습니다.'});
        }
    }
});

module.exports = router;