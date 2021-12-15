const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient();
const createError = require('http-errors')
const utils = require('./../../utils/utils')
require('dotenv').config()

class GetQuestionService {
  static async getQuestions(cat: string) {
    const skip = Math.max(0, Math.floor(Math.random() * 15) - 10);
    const orderBy = utils.randomPick(['id', 'content'])
    const orderDir = utils.randomPick(['asc', 'desc'])

    let category = await prisma.category.findUnique({
      where: {
        name: cat,
      },
    })

    let questions = await prisma.question.findMany({
      where: {
        categoryId: category.id,
      },
      take: 10,
      skip: skip,
      orderBy: { [orderBy]: orderDir},
      include: {
        responses: true,
      }
    });

    return questions;
  }
}

module.exports = GetQuestionService;