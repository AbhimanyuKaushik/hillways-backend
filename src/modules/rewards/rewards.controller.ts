
import { Request, Response } from 'express';
import { catchAsync } from '../../shared/catchAsync';
import { sendResponse } from '../../shared/sendResponse';
import { RewardsService } from './rewards.service';

const getMyRewards = catchAsync(
  async (req: Request, res: Response) => {
    const result = await RewardsService.getSummary(
      req.user!.id,
    );

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'HillPoints balance retrieved successfully',
      data: result,
    });
  },
);

const getRewardsHistory = catchAsync(
  async (req: Request, res: Response) => {
    const result = await RewardsService.getHistory(
      req.user!.id,
      req.query,
    );

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: 'HillPoints history retrieved successfully',
      data: result,
    });
  },
);

export const RewardsController = {
  getMyRewards,
  getRewardsHistory,
};
