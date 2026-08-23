/*
  Warnings:

  - The `damage` column on the `Attack` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `hp` column on the `NewCard` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `retreat` column on the `NewCard` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Attack" DROP COLUMN "damage",
ADD COLUMN     "damage" INTEGER DEFAULT 0;

-- AlterTable
ALTER TABLE "NewCard" DROP COLUMN "hp",
ADD COLUMN     "hp" INTEGER,
DROP COLUMN "retreat",
ADD COLUMN     "retreat" INTEGER;
