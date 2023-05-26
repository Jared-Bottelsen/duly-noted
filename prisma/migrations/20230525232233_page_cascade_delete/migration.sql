-- DropForeignKey
ALTER TABLE "Page" DROP CONSTRAINT "Page_folderId_fkey";

-- AddForeignKey
ALTER TABLE "Page" ADD CONSTRAINT "Page_folderId_fkey" FOREIGN KEY ("folderId") REFERENCES "Folder"("id") ON DELETE CASCADE ON UPDATE CASCADE;
