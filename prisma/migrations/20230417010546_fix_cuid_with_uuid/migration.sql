-- DropForeignKey
ALTER TABLE "Page" DROP CONSTRAINT "Page_id_fkey";

-- AddForeignKey
ALTER TABLE "Page" ADD CONSTRAINT "Page_id_fkey" FOREIGN KEY ("id") REFERENCES "Folder"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
