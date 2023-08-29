/*
  Warnings:

  - Made the column `content` on table `Page` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Page" ALTER COLUMN "content" SET NOT NULL;
