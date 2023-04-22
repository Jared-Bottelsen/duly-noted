/*
  Warnings:

  - A unique constraint covering the columns `[folderId]` on the table `Page` will be added. If there are existing duplicate values, this will fail.

*/
-- DropForeignKey
ALTER TABLE "Page" DROP CONSTRAINT "Page_id_fkey";

-- AlterTable
ALTER TABLE "Page" ADD COLUMN     "folderId" TEXT;

-- CreateIndex
CREATE UNIQUE INDEX "Page_folderId_key" ON "Page"("folderId");

-- AddForeignKey
ALTER TABLE "Page" ADD CONSTRAINT "Page_folderId_fkey" FOREIGN KEY ("folderId") REFERENCES "Folder"("id") ON DELETE SET NULL ON UPDATE CASCADE;
