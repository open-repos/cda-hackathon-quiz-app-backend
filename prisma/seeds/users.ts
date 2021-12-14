import { Prisma } from "@prisma/client"

export const users: Prisma.UserCreateInput[] = [
    {
        nickname: 'Andria',
        totalScore: 200,
        averageScore: 200,
        count: 1
    },
]