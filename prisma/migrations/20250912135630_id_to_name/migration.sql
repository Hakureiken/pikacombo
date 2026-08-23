/*
  Warnings:

  - You are about to drop the column `typesId` on the `NewCard` table. All the data in the column will be lost.
  - You are about to drop the column `weaknessesId` on the `NewCard` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "NewCard" DROP CONSTRAINT "NewCard_typesId_fkey";

-- DropForeignKey
ALTER TABLE "NewCard" DROP CONSTRAINT "NewCard_weaknessesId_fkey";

-- AlterTable
ALTER TABLE "NewCard" DROP COLUMN "typesId",
DROP COLUMN "weaknessesId",
ADD COLUMN     "typesName" TEXT,
ADD COLUMN     "weaknessesName" TEXT;

-- AddForeignKey
ALTER TABLE "NewCard" ADD CONSTRAINT "NewCard_typesName_fkey" FOREIGN KEY ("typesName") REFERENCES "Type"("name") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NewCard" ADD CONSTRAINT "NewCard_weaknessesName_fkey" FOREIGN KEY ("weaknessesName") REFERENCES "Type"("name") ON DELETE SET NULL ON UPDATE CASCADE;
