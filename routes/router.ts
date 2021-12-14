import { Request, Response, NextFunction } from "express"

const express = require('express')
const router = express.Router();
const createError = require('http-errors')
const QuestionController = require('../useCases/getRandomQuestions/questionController')

// router.get('/', (req: Request, res: Response) => {
//   res.send('Hello world !')
// })

router.get('/questions/:category', QuestionController.getRandomQuestions)
// router.get('/questions/:category', (req: Request, res: Response) => {

// })

// gestion des erreurs et routes inexistantes
router.use(async (req: Request, res: Response, next: NextFunction) => {
  console.log(createError.NotFound('Route not found !'))
  next(createError.NotFound('Route not found !'))
})

router.use((err: any, req: Request, res: Response, next: NextFunction) => {
  res.status(err.status || 500).json({
      status: false,
      message: err.message
  })
})

module.exports = router;

