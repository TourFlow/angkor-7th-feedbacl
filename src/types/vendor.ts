export type VendorType = {
  id: string;
  vendorName: string;
};

export type ServiceType = {
  id: string;
  serviceName: string;
  rating?: number;
  comment?: string;
};

export type CreateGuestFeedbackPublicModel = {
  guestId: string;
  appId: string;
  hotelFeedBack?: NewGuestFeedbackModel[];
  mealFeedBack?: NewGuestFeedbackModel[];
  guideFeedBack?: NewGuestFeedbackModel[];
  transportFeedBack?: NewGuestFeedbackModel[];
  serviceFeedBack?: NewGuestFeedbackModel[];
  flightFeedBack?: NewGuestFeedbackModel[];
};

export type NewGuestFeedbackModel = {
  comment: string;
  rating: string | number;
  hotelRoomId?: string;
  hotelId?: string;
  restaurantId?: string;
  restaurantMenuId?: string;
  guideId?: string;
  guideServiceId?: string;
  transportId?: string;
  vehicleId?: string;
  serviceId?: string;
  serviceRateId?: string;
  flightId?: string;
  flightRateId?: string;
  guestId?: string;
  appId?: string;
};
