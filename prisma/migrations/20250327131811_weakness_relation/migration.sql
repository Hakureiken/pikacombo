/*
  Warnings:

  - You are about to drop the column `weakness` on the `Card` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[weaknessId]` on the table `Card` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `weaknessId` to the `Card` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Card" DROP COLUMN "weakness",
ADD COLUMN     "weaknessId" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Card_weaknessId_key" ON "Card"("weaknessId");

-- AddForeignKey
ALTER TABLE "Card" ADD CONSTRAINT "Card_weaknessId_fkey" FOREIGN KEY ("weaknessId") REFERENCES "Type"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
