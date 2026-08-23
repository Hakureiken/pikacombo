/*
  Warnings:

  - You are about to drop the column `atkDesc` on the `Card` table. All the data in the column will be lost.
  - You are about to drop the column `atkDescSec` on the `Card` table. All the data in the column will be lost.
  - You are about to drop the column `atkNameSec` on the `Card` table. All the data in the column will be lost.
  - You are about to drop the column `atkValueSec` on the `Card` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Card" DROP COLUMN "atkDesc",
DROP COLUMN "atkDescSec",
DROP COLUMN "atkNameSec",
DROP COLUMN "atkValueSec",
ADD COLUMN     "atkDescription" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "atkDescriptionSecond" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "atkNameSecond" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "atkValueSecond" TEXT NOT NULL DEFAULT '';
