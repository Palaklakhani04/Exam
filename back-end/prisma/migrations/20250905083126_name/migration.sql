/*
  Warnings:

  - Added the required column `name` to the `Sale` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."Sale" ADD COLUMN     "name" TEXT NOT NULL;
