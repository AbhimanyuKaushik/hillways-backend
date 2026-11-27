import { AppError } from '../../shared/AppError';
import { env } from '../../config/env';
import { prisma } from '../../config/db';
import {
  IParkingPredictionInput,
  IParkingPredictionResponse,
  IParkingLocation,
} from './parking.interface';

/** Return active, non-deleted parking facilities for the citizen dropdown. */
const getParkingLocations = async (): Promise<IParkingLocation[]> => {
  return prisma.parking.findMany({
    where: {
      isActive: true,
      deletedAt: null,
    },
    select: {
      id: true,
      parkingCode: true,
      name: true,
      totalSpaces: true,
      vehicleTypes: true,
      parkingFeePerHour: true,
      securityRating: true,
      cctvAvailable: true,
      lightingAvailable: true,
    },
    orderBy: { name: 'asc' },
  });
};

const predictParking = async (
  payload: IParkingPredictionInput
): Promise<IParkingPredictionResponse> => {
  // Resolve the public parking code to a real, active database record.
  const parking = await prisma.parking.findUnique({
    where: { parkingCode: payload.parking_id },
    select: {
      id: true,
      parkingCode: true,
      totalSpaces: true,
      isActive: true,
      deletedAt: true,
    },
  });

  if (!parking || !parking.isActive || parking.deletedAt) {
    throw new AppError(404, 'Parking location not found or inactive');
  }

  // Never trust capacity supplied by the browser; use PostgreSQL as source of truth.
  const predictionPayload: IParkingPredictionInput = {
    ...payload,
    total_spaces: parking.totalSpaces,
  };

  const apiUrl = `${env.ML_API_URL.replace(/\/+$/, '')}/predict`;
  let response: Response;

  try {
    response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(predictionPayload),
      signal: AbortSignal.timeout(15000),
    });
  } catch (error) {
    if (error instanceof Error && error.name === 'TimeoutError') {
      throw new AppError(504, 'Parking prediction service timed out');
    }
    throw new AppError(503, 'Parking prediction service is currently unavailable');
  }

  let result: any;
  try {
    result = await response.json();
  } catch {
    throw new AppError(502, 'Invalid response received from parking prediction service');
  }

  if (!response.ok) {
    if (response.status === 422) {
      throw new AppError(400, 'Parking prediction service rejected the input');
    }
    throw new AppError(
      502,
      typeof result?.detail === 'string' ? result.detail : 'Parking prediction failed'
    );
  }

  if (
    result?.success !== true ||
    typeof result.predicted_occupancy !== 'number' ||
    typeof result.occupied_spaces !== 'number' ||
    typeof result.available_spaces !== 'number'
  ) {
    throw new AppError(502, 'Invalid prediction data received from ML service');
  }

  return {
    ...result,
    parking_id: parking.parkingCode,
    total_spaces: parking.totalSpaces,
  } as IParkingPredictionResponse;
};

export const ParkingService = {
  getParkingLocations,
  predictParking,
};
