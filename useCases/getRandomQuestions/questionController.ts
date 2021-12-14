import { Request, Response, NextFunction } from "express"

const createError = require('http-errors')
const QuestionService = require('./questionService')

class QuestionController {
  static getRandomQuestions = async (req: Request, res: Response, next: NextFunction) => {
    try {
      let category = req.params.category;
      let questions = await QuestionService.getRandomQuestions(category);
      console.log('questions')
      console.log(questions)

      res.status(200).json({
        status: true,
        message: "Question Controller !",
      });
    } catch (e: any) {
      next(createError(e.statusCode, e.message))
    }
  }
}

module.exports = QuestionController;