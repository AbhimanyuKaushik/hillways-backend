export interface IParkingPredictionInput {
  parking_id: string;
  total_spaces: number;
  vehicle_type: string;
  day_of_week: string;
  month: number;
  season: string;
  is_weekend: number;
  is_holiday: number;
  weather: string;
  temperature_c: number;
  local_event: string;
  traffic_level: string;
  parking_fee_per_hour: number;
  security_rating: number;
  cctv_available: number;
  lighting_available: number;
  hour: number;
  day: number;
  weekday_number: number;
  year: number;
}

export interface IParkingPredictionResponse {
  success: boolean;
  parking_id: string;
  predicted_occupancy: number;
  occupied_spaces: number;
  available_spaces: number;
  total_spaces: number;
  message: string;
}

export interface IParkingLocation {
  id: string;
  parkingCode: string;
  name: string;
  totalSpaces: number;
  vehicleTypes: string[];
  parkingFeePerHour: number;
  securityRating: number;
  cctvAvailable: boolean;
  lightingAvailable: boolean;
}
