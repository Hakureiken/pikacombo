/*
  Warnings:

  - The primary key for the `Ability` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Ability` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `abilityId` column on the `NewCard` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[type,name,effect]` on the table `Ability` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "NewCard" DROP CONSTRAINT "NewCard_abilityId_fkey";

-- AlterTable
ALTER TABLE "Ability" DROP CONSTRAINT "Ability_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Ability_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "NewCard" DROP COLUMN "abilityId",
ADD COLUMN     "abilityId" INTEGER;

-- CreateIndex
CREATE UNIQUE INDEX "Ability_type_name_effect_key" ON "Ability"("type", "name", "effect");

-- AddForeignKey
ALTER TABLE "NewCard" ADD CONSTRAINT "NewCard_abilityId_fkey" FOREIGN KEY ("abilityId") REFERENCES "Ability"("id") ON DELETE SET NULL ON UPDATE CASCADE;
