/*
  Warnings:

  - A unique constraint covering the columns `[homeId,userId]` on the table `UserHome` will be added. If there are existing duplicate values, this will fail.

*/
-- DropIndex
DROP INDEX "public"."UserHome_userId_homeId_key";

-- CreateIndex
CREATE UNIQUE INDEX "UserHome_homeId_userId_key" ON "UserHome"("homeId", "userId");
