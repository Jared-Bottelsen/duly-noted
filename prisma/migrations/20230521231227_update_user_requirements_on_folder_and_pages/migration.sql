/*
  Warnings:

  - Made the column `userId` on table `Folder` required. This step will fail if there are existing NULL values in that column.
  - Made the column `userId` on table `Page` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "Folder" DROP CONSTRAINT "Folder_userId_fkey";

-- DropForeignKey
ALTER TABLE "Page" DROP CONSTRAINT "Page_userId_fkey";

-- DropIndex
DROP INDEX "Folder_userId_key";

-- DropIndex
DROP INDEX "Page_userId_key";

-- AlterTable
ALTER TABLE "Folder" ALTER COLUMN "userId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Page" ALTER COLUMN "userId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Page" ADD CONSTRAINT "Page_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Folder" ADD CONSTRAINT "Folder_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
