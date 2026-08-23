/*
  Warnings:

  - You are about to drop the column `abilityId` on the `NewCard` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[name]` on the table `Ability` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "NewCard" DROP CONSTRAINT "NewCard_abilityId_fkey";

-- AlterTable
ALTER TABLE "NewCard" DROP COLUMN "abilityId",
ADD COLUMN     "abilityName" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Ability_name_key" ON "Ability"("name");

-- AddForeignKey
ALTER TABLE "NewCard" ADD CONSTRAINT "NewCard_abilityName_fkey" FOREIGN KEY ("abilityName") REFERENCES "Ability"("name") ON DELETE SET NULL ON UPDATE CASCADE;
