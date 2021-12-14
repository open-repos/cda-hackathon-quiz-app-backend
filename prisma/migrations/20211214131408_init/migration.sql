/*
  Warnings:

  - You are about to drop the column `historicalId` on the `GameMode` table. All the data in the column will be lost.
  - You are about to drop the `Historical` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE `Historical` DROP FOREIGN KEY `Historical_gameModeId_fkey`;

-- DropForeignKey
ALTER TABLE `Historical` DROP FOREIGN KEY `Historical_questionId_fkey`;

-- DropForeignKey
ALTER TABLE `Historical` DROP FOREIGN KEY `Historical_responseId_fkey`;

-- AlterTable
ALTER TABLE `GameMode` DROP COLUMN `historicalId`;

-- DropTable
DROP TABLE `Historical`;

-- CreateTable
CREATE TABLE `History` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `score` INTEGER NOT NULL,
    `position` INTEGER NOT NULL,
    `gameModeId` INTEGER NOT NULL,
    `responseTime` INTEGER NOT NULL,
    `questionId` INTEGER NOT NULL,
    `responseId` INTEGER NOT NULL,
    `rightAnswer` BOOLEAN NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `History` ADD CONSTRAINT `History_gameModeId_fkey` FOREIGN KEY (`gameModeId`) REFERENCES `GameMode`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `History` ADD CONSTRAINT `History_responseId_fkey` FOREIGN KEY (`responseId`) REFERENCES `Response`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `History` ADD CONSTRAINT `History_questionId_fkey` FOREIGN KEY (`questionId`) REFERENCES `Question`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
