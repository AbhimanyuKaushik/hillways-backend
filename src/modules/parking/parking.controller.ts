import { Request, Response } from 'express';
import { catchAsync } from '../../shared/catchAsync';
import { sendResponse } from '../../shared/sendResponse';
import { ParkingService } from './parking.service';

const getParkingLocations = catchAsync(
  async (_req: Request, res: Response) => {
    const result = await ParkingService.getParkingLocations();
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Parking locations retrieved successfully',
      data: result,
    });
  }
);

const predictParking = catchAsync(
  async (req: Request, res: Response) => {
    const result = await ParkingService.predictParking(req.body);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'Parking availability predicted successfully',
      data: result,
    });
  }
);

export const ParkingController = {
  getParkingLocations,
  predictParking,
};