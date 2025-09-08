-- DropForeignKey
ALTER TABLE "public"."SalesItem" DROP CONSTRAINT "SalesItem_productId_fkey";

-- AddForeignKey
ALTER TABLE "public"."SalesItem" ADD CONSTRAINT "SalesItem_productId_fkey" FOREIGN KEY ("productId") REFERENCES "public"."Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;
