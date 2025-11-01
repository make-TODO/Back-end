//로그인 회원가입 라우터

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

//새계정 추가, 회원가입(아이디 중복검사, 비밀번호 암호화) 
router.get('/api/register', (req,res)=>{
    render('register');
});

//회원가입 컨트롤러 실행
router.post('/register', authController.registerUser);

//로그인
router.post('/login', authController.loginUser);

//로그아웃
router.post('/logout', authController.logoutUser);

module.exports = router;