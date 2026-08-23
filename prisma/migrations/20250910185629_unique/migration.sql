/*
  Warnings:

  - The primary key for the `Attack` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Attack` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `_AttackToNewCard` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - A unique constraint covering the columns `[name,damage,effect]` on the table `Attack` will be added. If there are existing duplicate values, this will fail.
  - Changed the type of `A` on the `_AttackToNewCard` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "_AttackToNewCard" DROP CONSTRAINT "_AttackToNewCard_A_fkey";

-- AlterTable
ALTER TABLE "Attack" DROP CONSTRAINT "Attack_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ALTER COLUMN "cost" DROP NOT NULL,
ADD CONSTRAINT "Attack_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "_AttackToNewCard" DROP CONSTRAINT "_AttackToNewCard_AB_pkey",
DROP COLUMN "A",
ADD COLUMN     "A" INTEGER NOT NULL,
ADD CONSTRAINT "_AttackToNewCard_AB_pkey" PRIMARY KEY ("A", "B");

-- CreateIndex
CREATE UNIQUE INDEX "Attack_name_damage_effect_key" ON "Attack"("name", "damage", "effect");

-- AddForeignKey
ALTER TABLE "_AttackToNewCard" ADD CONSTRAINT "_AttackToNewCard_A_fkey" FOREIGN KEY ("A") REFERENCES "Attack"("id") ON DELETE CASCADE ON UPDATE CASCADE;
