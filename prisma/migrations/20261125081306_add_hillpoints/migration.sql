-- CreateEnum
CREATE TYPE "HillPointsStatus" AS ENUM ('PENDING', 'CREDITED', 'REJECTED');

-- CreateEnum
CREATE TYPE "HillPointsPurpose" AS ENUM ('COMPLAINT_REPORTED');

-- CreateTable
CREATE TABLE "HillPointsTransaction" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "complaintId" TEXT,
    "points" INTEGER NOT NULL,
    "purpose" "HillPointsPurpose" NOT NULL,
    "status" "HillPointsStatus" NOT NULL DEFAULT 'CREDITED',
    "description" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "HillPointsTransaction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "HillPointsTransaction_userId_createdAt_idx" ON "HillPointsTransaction"("userId", "createdAt");

-- CreateIndex
CREATE INDEX "HillPointsTransaction_status_idx" ON "HillPointsTransaction"("status");

-- CreateIndex
CREATE UNIQUE INDEX "HillPointsTransaction_complaintId_purpose_key" ON "HillPointsTransaction"("complaintId", "purpose");

-- AddForeignKey
ALTER TABLE "HillPointsTransaction" ADD CONSTRAINT "HillPointsTransaction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "HillPointsTransaction" ADD CONSTRAINT "HillPointsTransaction_complaintId_fkey" FOREIGN KEY ("complaintId") REFERENCES "Complaint"("id") ON DELETE SET NULL ON UPDATE CASCADE;
