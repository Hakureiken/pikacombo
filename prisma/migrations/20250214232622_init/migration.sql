/*
  Warnings:

  - Added the required column `abilityEffect` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `abilityName` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `atkDesc` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `atkDescSec` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `atkName` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `atkNameSec` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `atkValue` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `atkValueSec` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `energy` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `evo` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `hp` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `illustrator` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `nombre` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pack` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `retreat` to the `Card` table without a default value. This is not possible if the table is not empty.
  - Added the required column `weakness` to the `Card` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Card" ADD COLUMN     "abilityEffect" TEXT NOT NULL,
ADD COLUMN     "abilityName" TEXT NOT NULL,
ADD COLUMN     "atkDesc" TEXT NOT NULL,
ADD COLUMN     "atkDescSec" TEXT NOT NULL,
ADD COLUMN     "atkName" TEXT NOT NULL,
ADD COLUMN     "atkNameSec" TEXT NOT NULL,
ADD COLUMN     "atkValue" TEXT NOT NULL,
ADD COLUMN     "atkValueSec" TEXT NOT NULL,
ADD COLUMN     "energy" TEXT NOT NULL,
ADD COLUMN     "evo" TEXT NOT NULL,
ADD COLUMN     "hp" TEXT NOT NULL,
ADD COLUMN     "illustrator" TEXT NOT NULL,
ADD COLUMN     "nombre" TEXT NOT NULL,
ADD COLUMN     "pack" TEXT NOT NULL,
ADD COLUMN     "retreat" TEXT NOT NULL,
ADD COLUMN     "weakness" TEXT NOT NULL;
