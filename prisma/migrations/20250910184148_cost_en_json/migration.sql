/*
  Warnings:

  - Changed the type of `cost` on the `Attack` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Attack" DROP COLUMN "cost",
ADD COLUMN     "cost" JSONB NOT NULL;
