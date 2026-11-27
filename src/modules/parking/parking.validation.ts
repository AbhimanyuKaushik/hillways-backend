
import { z } from 'zod';

export const predictParkingSchema = z.object({
  body: z.object({
    parking_id: z.string().trim().min(1, 'Parking ID is required'),

    total_spaces: z.number().int().min(1).max(10000),

    vehicle_type: z.enum([
      'Car',
      'Bike',
      'Bus',
      'Truck',
      'Other',
    ]),

    day_of_week: z.enum([
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ]),

    month: z.number().int().min(1).max(12),

    season: z.enum([
      'Summer',
      'Monsoon',
      'Autumn',
      'Winter',
    ]),

    is_weekend: z.number().int().min(0).max(1),

    is_holiday: z.number().int().min(0).max(1),

    weather: z.enum([
      'Sunny',
      'Cloudy',
      'Rainy',
      'Foggy',
      'Other',
    ]),

    temperature_c: z.number().min(-20).max(60),

    local_event: z.string().trim().min(1),

    traffic_level: z.enum([
      'Low',
      'Moderate',
      'High',
    ]),

    parking_fee_per_hour: z.number().min(0),

    security_rating: z.number().int().min(1).max(5),

    cctv_available: z.number().int().min(0).max(1),

    lighting_available: z.number().int().min(0).max(1),

    hour: z.number().int().min(0).max(23),

    day: z.number().int().min(1).max(31),

    weekday_number: z.number().int().min(0).max(6),

    year: z.number().int().min(2000).max(2100),
  }),
});

export type PredictParkingInput = z.infer<
  typeof predictParkingSchema
>['body'];
