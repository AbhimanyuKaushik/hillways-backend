
import {
  HillPointsStatus,
  HillPointsPurpose,
} from '@prisma/client';

import { prisma } from '../../config/db';

const getSummary = async (userId: string) => {
  const [aggregate, verifiedReports] = await Promise.all([
    // Only credited HillPoints contribute to the wallet balance.
    prisma.hillPointsTransaction.aggregate({
      where: {
        userId,
        status: HillPointsStatus.CREDITED,
      },
      _sum: {
        points: true,
      },
    }),

    // Count only complaint rewards that have been credited.
    prisma.hillPointsTransaction.count({
      where: {
        userId,
        purpose: HillPointsPurpose.COMPLAINT_REPORTED,
        status: HillPointsStatus.CREDITED,
      },
    }),
  ]);

  const balance = aggregate._sum.points ?? 0;

  return {
    balance,
    totalEarned: balance,
    verifiedReports,
  };
};

const getHistory = async (
  userId: string,
  query: Record<string, any>,
) => {
  const page = Math.max(1, Number(query.page) || 1);

  const limit = Math.min(
    100,
    Math.max(1, Number(query.limit) || 10),
  );

  const skip = (page - 1) * limit;

  const where = { userId };

  const [items, total, summary] = await Promise.all([
    // Return all transactions, including pending and rejected ones.
    prisma.hillPointsTransaction.findMany({
      where,
      include: {
        complaint: {
          select: {
            referenceCode: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limit,
    }),

    prisma.hillPointsTransaction.count({
      where,
    }),

    getSummary(userId),
  ]);

  return {
    summary,

    items: items.map((item) => ({
      id: item.id,
      points: item.points,
      purpose: item.purpose,
      description: item.description,
      complaintId: item.complaint?.referenceCode,
      status: item.status,
      createdAt: item.createdAt,
    })),

    meta: {
      page,
      limit,
      totalItems: total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const RewardsService = {
  getSummary,
  getHistory,
};
