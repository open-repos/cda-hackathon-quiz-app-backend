import { PrismaClient } from "@prisma/client"

const { users } = require('./seeds/users')

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding users...')
    for (const u of users) await prisma.user.create({ data: u })

    console.log('Seeding finished.')
}

main().catch((e) => {
    console.error(e)
    process.exit(1)
}).finally(async () => {
    await prisma.$disconnect()
})