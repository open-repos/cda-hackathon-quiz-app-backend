const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient();
const createError = require('http-errors')
require('dotenv').config()

class QuestionService {
  static async getRandomQuestions(category: string) {
    let questions = await prisma.question.findMany({
      where: {
        categoryId: {
          equals: 1
        }
      }
    });
    return questions;
  }
}

module.exports = QuestionService;