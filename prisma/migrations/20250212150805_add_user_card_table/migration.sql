/*
  Warnings:

  - The primary key for the `DeckCard` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - Added the required column `userId` to the `DeckCard` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "DeckCard" DROP CONSTRAINT "DeckCard_pkey",
ADD COLUMN     "userId" TEXT NOT NULL,
ADD CONSTRAINT "DeckCard_pkey" PRIMARY KEY ("deckId", "cardId", "userId");

-- CreateTable
CREATE TABLE "UserCard" (
    "userId" TEXT NOT NULL,
    "cardId" TEXT NOT NULL,

    CONSTRAINT "UserCard_pkey" PRIMARY KEY ("userId","cardId")
);

-- AddForeignKey
ALTER TABLE "DeckCard" ADD CONSTRAINT "DeckCard_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserCard" ADD CONSTRAINT "UserCard_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UserCard" ADD CONSTRAINT "UserCard_cardId_fkey" FOREIGN KEY ("cardId") REFERENCES "Card"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
