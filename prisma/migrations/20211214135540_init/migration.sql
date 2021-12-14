/*
  Warnings:

  - Added the required column `gameId` to the `History` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `History` ADD COLUMN `gameId` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `History` ADD CONSTRAINT `History_gameId_fkey` FOREIGN KEY (`gameId`) REFERENCES `Game`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
