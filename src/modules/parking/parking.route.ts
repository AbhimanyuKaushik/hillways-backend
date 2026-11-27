import { Router } from 'express';
import { Role } from '@prisma/client';
import { authenticate, authorize } from '../../middlewares/auth';
import { validateRequest } from '../../middlewares/validateRequest';
import { ParkingController } from './parking.controller';
import * as schemas from './parking.validation';

const router = Router();
router.use(authenticate);

router.get(
  '/locations',
  authorize(Role.CITIZEN, Role.STAFF, Role.ADMIN),
  ParkingController.getParkingLocations
);

router.post(
  '/predict',
  authorize(Role.CITIZEN, Role.STAFF, Role.ADMIN),
  validateRequest(schemas.predictParkingSchema),
  ParkingController.predictParking
);

export const ParkingRoutes = router;
