/*
  Warnings:

  - You are about to drop the column `boosterId` on the `NewCard` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "NewCard" DROP CONSTRAINT "NewCard_boosterId_fkey";

-- AlterTable
ALTER TABLE "NewCard" DROP COLUMN "boosterId";

-- AlterTable
ALTER TABLE "Type" ADD COLUMN     "value" TEXT DEFAULT '';

-- CreateTable
CREATE TABLE "_BoosterToNewCard" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_BoosterToNewCard_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_BoosterToNewCard_B_index" ON "_BoosterToNewCard"("B");

-- AddForeignKey
ALTER TABLE "_BoosterToNewCard" ADD CONSTRAINT "_BoosterToNewCard_A_fkey" FOREIGN KEY ("A") REFERENCES "Booster"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BoosterToNewCard" ADD CONSTRAINT "_BoosterToNewCard_B_fkey" FOREIGN KEY ("B") REFERENCES "NewCard"("id") ON DELETE CASCADE ON UPDATE CASCADE;
