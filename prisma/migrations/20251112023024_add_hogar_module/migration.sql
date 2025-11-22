/*
  Warnings:

  - A unique constraint covering the columns `[userId,homeId]` on the table `UserHome` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateEnum
CREATE TYPE "InviteStatus" AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED');

-- AlterEnum
ALTER TYPE "HomeRole" ADD VALUE 'GUEST';

-- AlterTable
ALTER TABLE "Expense" ADD COLUMN     "isShared" BOOLEAN NOT NULL DEFAULT false;

-- AlterTable
ALTER TABLE "Home" ADD COLUMN     "alias" TEXT,
ADD COLUMN     "description" TEXT;

-- AlterTable
ALTER TABLE "UserHome" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "status" "InviteStatus" NOT NULL DEFAULT 'PENDING';

-- CreateIndex
CREATE UNIQUE INDEX "UserHome_userId_homeId_key" ON "UserHome"("userId", "homeId");
