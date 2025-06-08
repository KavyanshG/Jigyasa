const express = require('express');
const router = express.Router();

const quizController = require('../controllers/quiz.controller');

router.get('/:quizId', quizController.getQuizById);

router.post('/add', quizController.createQuiz);

module.exports = router;