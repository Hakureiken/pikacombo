/*
  Warnings:

  - You are about to drop the `Card` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `NewCard` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Pack` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_AttackToNewCard` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `_BoosterToNewCard` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "Card" DROP CONSTRAINT "Card_packId_fkey";

-- DropForeignKey
ALTER TABLE "Card" DROP CONSTRAINT "Card_rarityId_fkey";

-- DropForeignKey
ALTER TABLE "Card" DROP CONSTRAINT "Card_typeId_fkey";

-- DropForeignKey
ALTER TABLE "Card" DROP CONSTRAINT "Card_weaknessId_fkey";

-- DropForeignKey
ALTER TABLE "DeckCard" DROP CONSTRAINT "DeckCard_cardId_fkey";

-- DropForeignKey
ALTER TABLE "NewCard" DROP CONSTRAINT "NewCard_abilityName_fkey";

-- DropForeignKey
ALTER TABLE "NewCard" DROP CONSTRAINT "NewCard_setId_fkey";

-- DropForeignKey
ALTER TABLE "NewCard" DROP CONSTRAINT "NewCard_typesName_fkey";

-- DropForeignKey
ALTER TABLE "NewCard" DROP CONSTRAINT "NewCard_weaknessesName_fkey";

-- DropForeignKey
ALTER TABLE "UserCard" DROP CONSTRAINT "UserCard_cardId_fkey";

-- DropForeignKey
ALTER TABLE "_AttackToNewCard" DROP CONSTRAINT "_AttackToNewCard_A_fkey";

-- DropForeignKey
ALTER TABLE "_AttackToNewCard" DROP CONSTRAINT "_AttackToNewCard_B_fkey";

-- DropForeignKey
ALTER TABLE "_BoosterToNewCard" DROP CONSTRAINT "_BoosterToNewCard_A_fkey";

-- DropForeignKey
ALTER TABLE "_BoosterToNewCard" DROP CONSTRAINT "_BoosterToNewCard_B_fkey";

-- AlterTable
ALTER TABLE "Rarity" ADD COLUMN     "image" TEXT;

-- DropTable
DROP TABLE "Card";

-- DropTable
DROP TABLE "NewCard";

-- DropTable
DROP TABLE "Pack";

-- DropTable
DROP TABLE "_AttackToNewCard";

-- DropTable
DROP TABLE "_BoosterToNewCard";

-- CreateTable
CREATE TABLE "Cards" (
    "id" TEXT NOT NULL,
    "category" TEXT,
    "illustrator" TEXT,
    "image" TEXT NOT NULL DEFAULT '',
    "localId" TEXT NOT NULL DEFAULT '',
    "name" TEXT NOT NULL DEFAULT '',
    "rarityName" TEXT,
    "setId" TEXT,
    "variants" JSONB,
    "effect" TEXT,
    "trainerType" TEXT,
    "hp" INTEGER,
    "typesName" TEXT,
    "evolveFrom" TEXT,
    "stage" TEXT,
    "suffix" TEXT,
    "abilityName" TEXT,
    "weaknessesName" TEXT,
    "retreat" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Cards_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_AttackToCards" (
    "A" INTEGER NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_AttackToCards_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateTable
CREATE TABLE "_BoosterToCards" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_BoosterToCards_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_AttackToCards_B_index" ON "_AttackToCards"("B");

-- CreateIndex
CREATE INDEX "_BoosterToCards_B_index" ON "_BoosterToCards"("B");

-- AddForeignKey
ALTER TABLE "Cards" ADD CONSTRAINT "Cards_rarityName_fkey" FOREIGN KEY ("rarityName") REFERENCES "Rarity"("name") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cards" ADD CONSTRAINT "Cards_typesName_fkey" FOREIGN KEY ("typesName") REFERENCES "Type"("name") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cards" ADD CONSTRAINT "Cards_weaknessesName_fkey" FOREIGN KEY ("weaknessesName") REFERENCES "Type"("name") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cards" ADD CONSTRAINT "Cards_setId_fkey" FOREIGN KEY ("setId") REFERENCES "Set"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Cards" ADD CONSTRAINT "Cards_abilityName_fkey" FOREIGN KEY ("abilityName") REFERENCES "Ability"("name") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AttackToCards" ADD CONSTRAINT "_AttackToCards_A_fkey" FOREIGN KEY ("A") REFERENCES "Attack"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AttackToCards" ADD CONSTRAINT "_AttackToCards_B_fkey" FOREIGN KEY ("B") REFERENCES "Cards"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BoosterToCards" ADD CONSTRAINT "_BoosterToCards_A_fkey" FOREIGN KEY ("A") REFERENCES "Booster"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BoosterToCards" ADD CONSTRAINT "_BoosterToCards_B_fkey" FOREIGN KEY ("B") REFERENCES "Cards"("id") ON DELETE CASCADE ON UPDATE CASCADE;
