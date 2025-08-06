export type ItineraryType = {
  itineraryProducts?: ItineraryProductType[];
  quoteHotels?: HotelQuoteType[];
  quoteRestaurants?: MealQuoteType[];
  quoteGuides?: GuideQuoteType[];
  quoteTransports?: TransportQuoteType[];
  quoteServices?: ServiceQuoteType[];
  quoteFlights?: FlightQuoteType[];
} & ItineraryDayType;

export type ItineraryDayType = {
  guestId: string;
  id: string;
  createdAt: string;
  appId: string;
  version: number;
  createdBy: string;
  packageId: string;
  itineraryDay: string;
  itineraryDate: string;
  itineraryVersionId: string;
};

export type ItineraryProductType = {
  guestId: string | null;
  id: string;
  createdAt: string | null;
  appId: string | null;
  tourType: string | null;
  version: number | null;
  note: string | null;
  tourName: string | null;
  startTime: string | null;
  endTime: string | null;
  destination: string | null;
  tourDescription: string | null;
  itineraryDayId: string | null;
  productId: string | null;
  packageId: string | null;
};

export type HotelQuoteType = {
  id: string;
  hotel: {
    id: string;
    accommodationName: string;
  };
  room: {
    id: string;
    roomType: string;
  };
};

export type MealQuoteType = {
  id: string;
  restaurant: {
    id: string;
    restaurantName: string;
  };
  menu: {
    id: string;
    menuName: string;
  };
};

export type GuideQuoteType = {
  id: string;
  guide: {
    id: string;
    guideName: string;
  };
  guideService: {
    id: string;
    guideServiceName: string;
  };
};

export type TransportQuoteType = {
  id: string;
  transport: {
    id: string;
    transportName: string;
  };
  vehicle: {
    id: string;
    vehicleName: string;
  };
};

export type ServiceQuoteType = {
  id: string;
  service: {
    id: string;
    serviceName: string;
  };
  serviceRate: {
    id: string;
    nameOfService: string;
  };
};

export type FlightQuoteType = {
  id: string;
  flight: {
    id: string;
    flightName: string;
  };
  flightRate: {
    id: string;
    nameOfFlight: string;
  };
};
