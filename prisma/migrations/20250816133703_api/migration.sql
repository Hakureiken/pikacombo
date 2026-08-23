/*
  Warnings:

  - You are about to drop the `Sets` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropTable
DROP TABLE "Sets";

-- CreateTable
CREATE TABLE "Set" (
    "id" TEXT NOT NULL,
    "logo" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "symbol" TEXT NOT NULL,
    "cardCount" JSONB NOT NULL,

    CONSTRAINT "Set_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "NewCard" (
    "id" TEXT NOT NULL,
    "category" TEXT,
    "illustrator" TEXT,
    "image" TEXT NOT NULL DEFAULT '',
    "localId" TEXT NOT NULL DEFAULT '',
    "name" TEXT NOT NULL DEFAULT '',
    "rarity" TEXT,
    "setId" TEXT,
    "variants" TEXT,
    "effect" TEXT,
    "trainerType" TEXT,
    "hp" TEXT,
    "typesId" TEXT,
    "evolveFrom" TEXT,
    "stage" TEXT,
    "suffix" TEXT,
    "abilityId" TEXT,
    "weaknessesId" TEXT,
    "retreat" TEXT,
    "boosterId" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "NewCard_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Ability" (
    "id" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT '',
    "name" TEXT NOT NULL DEFAULT '',
    "effect" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "Ability_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Attack" (
    "id" TEXT NOT NULL,
    "cost" TEXT NOT NULL DEFAULT '',
    "name" TEXT NOT NULL DEFAULT '',
    "effect" TEXT NOT NULL DEFAULT '',
    "damage" TEXT NOT NULL DEFAULT '',

    CONSTRAINT "Attack_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Booster" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Booster_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_AttackToNewCard" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_AttackToNewCard_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_AttackToNewCard_B_index" ON "_AttackToNewCard"("B");

-- AddForeignKey
ALTER TABLE "NewCard" ADD CONSTRAINT "NewCard_typesId_fkey" FOREIGN KEY ("typesId") REFERENCES "Type"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NewCard" ADD CONSTRAINT "NewCard_weaknessesId_fkey" FOREIGN KEY ("weaknessesId") REFERENCES "Type"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NewCard" ADD CONSTRAINT "NewCard_setId_fkey" FOREIGN KEY ("setId") REFERENCES "Set"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NewCard" ADD CONSTRAINT "NewCard_abilityId_fkey" FOREIGN KEY ("abilityId") REFERENCES "Ability"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "NewCard" ADD CONSTRAINT "NewCard_boosterId_fkey" FOREIGN KEY ("boosterId") REFERENCES "Booster"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AttackToNewCard" ADD CONSTRAINT "_AttackToNewCard_A_fkey" FOREIGN KEY ("A") REFERENCES "Attack"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_AttackToNewCard" ADD CONSTRAINT "_AttackToNewCard_B_fkey" FOREIGN KEY ("B") REFERENCES "NewCard"("id") ON DELETE CASCADE ON UPDATE CASCADE;
