-- CreateTable
CREATE TABLE "Parking" (
    "id" TEXT NOT NULL,
    "parkingCode" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "address" TEXT NOT NULL,
    "latitude" DOUBLE PRECISION NOT NULL,
    "longitude" DOUBLE PRECISION NOT NULL,
    "totalSpaces" INTEGER NOT NULL,
    "vehicleTypes" TEXT[],
    "parkingFeePerHour" DOUBLE PRECISION NOT NULL DEFAULT 0,
    "securityRating" INTEGER NOT NULL DEFAULT 1,
    "cctvAvailable" BOOLEAN NOT NULL DEFAULT false,
    "lightingAvailable" BOOLEAN NOT NULL DEFAULT false,
    "openingTime" TEXT,
    "closingTime" TEXT,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "deletedAt" TIMESTAMP(3),

    CONSTRAINT "Parking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ParkingPrediction" (
    "id" TEXT NOT NULL,
    "parkingId" TEXT NOT NULL,
    "predictedOccupancy" DOUBLE PRECISION NOT NULL,
    "occupiedSpaces" INTEGER NOT NULL,
    "availableSpaces" INTEGER NOT NULL,
    "totalSpaces" INTEGER NOT NULL,
    "inputData" JSONB NOT NULL,
    "predictedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ParkingPrediction_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Parking_parkingCode_key" ON "Parking"("parkingCode");

-- CreateIndex
CREATE INDEX "Parking_isActive_deletedAt_idx" ON "Parking"("isActive", "deletedAt");

-- CreateIndex
CREATE INDEX "ParkingPrediction_parkingId_predictedAt_idx" ON "ParkingPrediction"("parkingId", "predictedAt");

-- AddForeignKey
ALTER TABLE "ParkingPrediction" ADD CONSTRAINT "ParkingPrediction_parkingId_fkey" FOREIGN KEY ("parkingId") REFERENCES "Parking"("id") ON DELETE CASCADE ON UPDATE CASCADE;
