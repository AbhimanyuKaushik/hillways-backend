
import { Router } from 'express';
import { authenticate, authorize } from '../../middlewares/auth';
import { Role } from '@prisma/client';
import { RewardsController } from './rewards.controller';

const router = Router();

router.use(authenticate);
router.use(authorize(Role.CITIZEN));

router.get('/me', RewardsController.getMyRewards);
router.get('/stats', RewardsController.getMyRewards);
router.get('/history', RewardsController.getRewardsHistory);

export const RewardsRoutes = router;
