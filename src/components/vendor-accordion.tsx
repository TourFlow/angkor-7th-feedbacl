"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  Accordion,
  AccordionItem,
  Button,
  cn,
  Tooltip,
} from "@nextui-org/react";
import VendorAccordionItem from "./vendor-accordion-item";
import {
  FlightQuoteType,
  GuideQuoteType,
  HotelQuoteType,
  ItineraryType,
  MealQuoteType,
  ServiceQuoteType,
  TransportQuoteType,
} from "@/types/itinerary";
import * as _ from "lodash";
import { z } from "zod";
import { SubmitHandler, useFieldArray, useForm } from "react-hook-form";
import { vendorQuoteZod } from "@/validation/vendor-quote";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { createFeedback } from "@/actions/create-feedback-action";
import { useRouter } from "next/navigation";
import { useReactToPrint } from "react-to-print";
import { useRef } from "react";
import { Printer } from "lucide-react";
import dayjs from "dayjs";

const VendorAccordionSchema = z.object({
  hotelFeedback: z.array(vendorQuoteZod).nullable().optional(),
  mealFeedback: z.array(vendorQuoteZod).nullable().optional(),
  guideFeedback: z.array(vendorQuoteZod).nullable().optional(),
  transportFeedback: z.array(vendorQuoteZod).nullable().optional(),
  serviceFeedback: z.array(vendorQuoteZod).nullable().optional(),
  flightFeedback: z.array(vendorQuoteZod).nullable().optional(),
});

type VendorAccordionSchemaType = z.infer<typeof VendorAccordionSchema>;

type Props = {
  guestId: string;
  appId: string;
  itineraryData?: ItineraryType[];
};

export default function VendorAccordion({
  itineraryData,
  guestId,
  appId,
}: Props) {
  const defaultQuestion = "How would you rate the quality of our services?";
  const printRef = useRef<HTMLDivElement>(null);

  // const router = useRouter();

  // Grouping quotes by type using Lodash's `_.groupBy` function
  const allQuotes = _.reduce(
    itineraryData || [],
    (
      acc: {
        hotel: HotelQuoteType[];
        meal: MealQuoteType[];
        guide: GuideQuoteType[];
        transport: TransportQuoteType[];
        service: ServiceQuoteType[];
        flight: FlightQuoteType[];
      },
      load
    ) => {
      if (load.quoteHotels) acc.hotel.push(...load.quoteHotels);
      if (load.quoteRestaurants) acc.meal.push(...load.quoteRestaurants);
      if (load.quoteGuides) acc.guide.push(...load.quoteGuides);
      if (load.quoteTransports) acc.transport.push(...load.quoteTransports);
      if (load.quoteServices) acc.service.push(...load.quoteServices);
      if (load.quoteFlights) acc.flight.push(...load.quoteFlights);
      return acc;
    },
    { hotel: [], meal: [], guide: [], transport: [], service: [], flight: [] }
  );

  // Group hotel quotes by `accommodationName` using Lodash's `_.groupBy` a
  const groupedHotelQuotes = _.groupBy(
    allQuotes.hotel,
    (hotelQuote) => hotelQuote.hotel.accommodationName || "(unknown)"
  );

  // Create hotelDetails based on grouped hotels
  const hotelDetails = _.map(groupedHotelQuotes, (hotelQuotes, hotelName) => ({
    id: hotelQuotes[0]?.hotel?.id,
    hotelName,
    rooms: _.map(hotelQuotes, (item) => ({
      id: item?.room?.id,
      roomType: item?.room?.roomType,
    })),
  }));

  // Group meal quotes by `restaurantName`
  const groupedMealQuotes = _.groupBy(
    allQuotes.meal,
    (mealQuote) => mealQuote?.restaurant?.restaurantName || "(unknown)"
  );

  // Create mealDetails based on grouped restaurants
  const mealDetails = _.map(
    groupedMealQuotes,
    (mealQuotes, restaurantName) => ({
      id: mealQuotes[0]?.restaurant?.id,
      mealName: restaurantName || "(unknown)",
      menus: _.map(mealQuotes, (item) => ({
        id: item?.menu?.id,
        mealType: item?.menu?.menuName,
      })),
    })
  );

  // Group guide quotes by `guideName`
  const groupedGuideQuotes = _.groupBy(
    allQuotes.guide,
    (guideQuote) => guideQuote?.guide?.guideName || "(unknown)"
  );

  // Create guideDetails based on grouped guides
  const guideDetails = _.map(groupedGuideQuotes, (guideQuotes, guideName) => ({
    id: guideQuotes[0]?.guide?.id,
    guideName: guideName,
    guideServices: _.map(guideQuotes, (item) => ({
      id: item?.guideService?.id,
      serviceType: item?.guideService?.guideServiceName,
    })),
  }));

  // Group transport quotes by `transportName`
  const groupedTransportQuotes = _.groupBy(
    allQuotes.transport,
    (transportQuote) => transportQuote?.transport?.transportName || "(unknown)"
  );

  // Create transportDetails based on grouped transport names
  const transportDetails = _.map(
    groupedTransportQuotes,
    (transportQuotes, transportName) => ({
      id: transportQuotes[0]?.transport?.id,
      transportName: transportName,
      vehicles: _.map(transportQuotes, (item) => ({
        id: item?.vehicle?.id,
        vehicleType: item?.vehicle?.vehicleName,
      })),
    })
  );

  // Group service quotes by `serviceName`
  const groupedServiceQuotes = _.groupBy(
    allQuotes.service,
    (serviceQuote) => serviceQuote?.service?.serviceName || "(unknown)"
  );

  // Create serviceDetails based on grouped services
  const serviceDetails = _.map(
    groupedServiceQuotes,
    (serviceQuotes, serviceName) => ({
      id: serviceQuotes[0]?.service?.id,
      serviceName: serviceName,
      serviceRates: _.map(serviceQuotes, (item) => ({
        id: item?.serviceRate?.id,
        serviceType: item?.serviceRate?.nameOfService,
      })),
    })
  );

  // Group flight quotes by `flightName`
  const groupedFlightQuotes = _.groupBy(
    allQuotes.flight,
    (flightQuote) => flightQuote?.flight?.flightName || "(unknown)"
  );

  // Create flightDetails based on grouped flights
  const flightDetails = _.map(
    groupedFlightQuotes,
    (flightQuotes, flightName) => ({
      id: flightQuotes[0]?.flight?.id,
      flightName: flightName,
      flightRates: _.map(flightQuotes, (item) => ({
        id: item?.flightRate?.id,
        flightType: item?.flightRate?.nameOfFlight,
      })),
    })
  );

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
    setValue,
    control,
  } = useForm<VendorAccordionSchemaType>({
    resolver: zodResolver(VendorAccordionSchema),
    defaultValues: {
      hotelFeedback:
        hotelDetails?.map((item) => ({
          id: item.id,
          vendorName: item?.hotelName,
          service: item.rooms.map((load) => ({
            id: load.id,
            serviceName: load?.roomType || "(unknown)",
            rating: 0,
            comment: "",
          })),
        })) || [],
      mealFeedback:
        mealDetails?.map((item) => ({
          id: item.id,
          vendorName: item?.mealName,
          service: item.menus.map((load) => ({
            id: load.id,
            serviceName: load?.mealType || "(unknown)",
            rating: 0,
            comment: "",
          })),
        })) || [],
      guideFeedback:
        guideDetails?.map((item) => ({
          id: item.id,
          vendorName: item?.guideName,
          service: item.guideServices.map((load) => ({
            id: load.id,
            serviceName: load?.serviceType || "(unknown)",
            rating: 0,
            comment: "",
          })),
        })) || [],
      transportFeedback:
        transportDetails?.map((item) => ({
          id: item.id,
          vendorName: item?.transportName,
          service: item.vehicles.map((load) => ({
            id: load.id,
            serviceName: load?.vehicleType || "(unknown)",
            rating: 0,
            comment: "",
          })),
        })) || [],
      serviceFeedback:
        serviceDetails?.map((item) => ({
          id: item.id,
          vendorName: item?.serviceName,
          service: item.serviceRates.map((load) => ({
            id: load.id,
            serviceName: load?.serviceType || "(unknown)",
            rating: 0,
            comment: "",
          })),
        })) || [],
      flightFeedback:
        flightDetails?.map((item) => ({
          id: item.id,
          vendorName: item?.flightName,
          service: item.flightRates.map((load) => ({
            id: load.id,
            serviceName: load?.flightType || "(unknown)",
            rating: 0,
            comment: "",
          })),
        })) || [],
    },
  });

  const { fields: hotelFields } = useFieldArray({
    control,
    name: "hotelFeedback",
  });

  const { fields: mealFields } = useFieldArray({
    control,
    name: "mealFeedback",
  });

  const { fields: guideFields } = useFieldArray({
    control,
    name: "guideFeedback",
  });

  const { fields: transportFields } = useFieldArray({
    control,
    name: "transportFeedback",
  });

  const { fields: serviceFields } = useFieldArray({
    control,
    name: "serviceFeedback",
  });

  const { fields: flightFields } = useFieldArray({
    control,
    name: "flightFeedback",
  });

  const { mutate: runCreate, isPending } = useMutation({
    mutationFn: createFeedback,
    onSuccess: (res) => {
      if (!res.ok) {
        toast.error(res.message);
        return;
      }
      toast.success(res.message);
      reset();
      // router.push("/thank-you");
    },
  });

  const onSubmit: SubmitHandler<VendorAccordionSchemaType> = (data) => {
    if (!appId) {
      toast.error("Cannot find organization!");
    }
    if (!guestId) {
      toast.error("Cannot find guest!");
    }

    const formattedHotelFeedback = data.hotelFeedback
      ?.filter((item) => item.id)
      .flatMap((item) =>
        item.service
          .filter((load) => load.id)
          .map((load) => ({
            comment: item.comment || "",
            rating: load.rating || 0,
            hotelRoomId: load.id,
            hotelId: item.id,
          }))
      );

    const formattedMealFeedback = data.mealFeedback
      ?.filter((item) => item.id)
      .flatMap((item) =>
        item.service
          .filter((load) => load.id)
          .map((load) => ({
            comment: item.comment || "",
            rating: load.rating || 0,
            restaurantMenuId: load.id,
            restaurantId: item.id,
          }))
      );

    const formattedGuideFeedback = data.guideFeedback
      ?.filter((item) => item.id)
      .flatMap((item) =>
        item.service
          .filter((load) => load.id)
          .map((load) => ({
            comment: item.comment || "",
            rating: load.rating || 0,
            guideServiceId: load.id,
            guideId: item.id,
          }))
      );

    const formattedTransportFeedback = data.transportFeedback
      ?.filter((item) => item.id)
      .flatMap((item) =>
        item.service
          .filter((load) => load.id)
          .map((load) => ({
            comment: item.comment || "",
            rating: load.rating || 0,
            vehicleId: load.id,
            transportId: item.id,
          }))
      );

    const formattedServiceFeedback = data.serviceFeedback
      ?.filter((item) => item.id)
      .flatMap((item) =>
        item.service
          .filter((load) => load.id)
          .map((load) => ({
            comment: item.comment || "",
            rating: load.rating || 0,
            serviceRateId: load.id,
            serviceId: item.id,
          }))
      );

    const formattedFlightFeedback = data.flightFeedback
      ?.filter((item) => item.id)
      .flatMap((item) =>
        item.service
          .filter((load) => load.id)
          .map((load) => ({
            comment: item.comment || "",
            rating: load.rating || 0,
            flightRateId: load.id,
            flightId: item.id,
          }))
      );

    runCreate({
      guestId,
      appId,
      hotelFeedBack: formattedHotelFeedback,
      mealFeedBack: formattedMealFeedback,
      guideFeedBack: formattedGuideFeedback,
      transportFeedBack: formattedTransportFeedback,
      serviceFeedBack: formattedServiceFeedback,
      flightFeedBack: formattedFlightFeedback,
    });
  };

  const handlePrint = useReactToPrint({
    contentRef: printRef as React.RefObject<HTMLDivElement>,
    // onBeforePrint: () => {},
    onAfterPrint: () => {},
    pageStyle: `
      @media print {
          @page {
              margin: 20px;
          }
          .tf-report-title {
              display: block !important;
          }
          .print-break {
              page-break-before: always;
          }
          .print-hidden {
            display: none !important;
          }
      }
    `,
  });

  return (
    <div>
      <div>
        <Tooltip content="Print">
          <Button
            onPress={() => handlePrint()}
            startContent={<Printer size={18} />}
            isDisabled={isPending}
            isIconOnly
            size="sm"
          />
        </Tooltip>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div
          ref={printRef}
          className={cn("print:mx-0 text-[15px] bg-white text-black")}
        >
          {/* <style jsx media="print">
            {`
              @page {
                size: landscape;
              }
            `}
          </style> */}
          <div className="hidden tf-report-title mb-4">
            <h3 className="text-xl font-bold">Guest&apos;s Name:</h3>
            <p className="text-sm text-gray-500">
              Date: {dayjs().format("DD-MMM-YYYY")}
            </p>
            <p className="text-sm text-gray-500">
              Please share your feedback by rating the suppliers in your tour. 1
              means the worst while 10 is the best.
            </p>
          </div>
          <Accordion selectionMode="multiple" defaultExpandedKeys={["hotel"]}>
            <AccordionItem
              key="hotel"
              aria-label={"hotel"}
              title={<p className="font-semibold">Hotel</p>}
            >
              {hotelFields && hotelFields.length > 0 ? (
                defaultQuestion
              ) : (
                <p className="text-center text-gray-500">No data</p>
              )}
              <div
                className={cn(
                  "my-4 divide-y-1",
                  hotelFields && hotelFields.length > 0 && "border"
                )}
              >
                {hotelFields.map((item, index) => {
                  const isValid = !!(
                    item.id && item.service?.every((e) => e.id)
                  );
                  return (
                    <VendorAccordionItem
                      isValid={isValid}
                      formName="hotelFeedback"
                      key={item.id}
                      vendorName={item.vendorName}
                      setValue={setValue}
                      index={index}
                      services={item.service}
                      watch={watch}
                      register={register}
                    />
                  );
                })}
              </div>
            </AccordionItem>
            <AccordionItem
              key="meal"
              aria-label={"meal"}
              title={<p className="font-semibold">Meal</p>}
              className="print-break"
            >
              {mealFields && mealFields.length > 0 ? (
                defaultQuestion
              ) : (
                <p className="text-center text-gray-500">No data</p>
              )}
              <div
                className={cn(
                  "my-4 divide-y-1",
                  mealFields && mealFields.length > 0 && "border"
                )}
              >
                {mealFields.map((item, index) => {
                  const mealName = item.vendorName;
                  const menus = item.service;
                  const isValid = !!(
                    item.id && item.service?.every((e) => e.id)
                  );
                  return (
                    <VendorAccordionItem
                      isValid={isValid}
                      formName="mealFeedback"
                      key={item.id}
                      vendorName={mealName}
                      setValue={setValue}
                      index={index}
                      services={menus}
                      watch={watch}
                      register={register}
                    />
                  );
                })}
              </div>
            </AccordionItem>
            <AccordionItem
              key="guide"
              aria-label={"guide"}
              title={<p className="font-semibold">Guide</p>}
              className="print-break"
            >
              {guideFields && guideFields.length > 0 ? (
                defaultQuestion
              ) : (
                <p className="text-center text-gray-500">No data</p>
              )}
              <div
                className={cn(
                  "my-4 divide-y-1",
                  guideFields && guideFields.length > 0 && "border"
                )}
              >
                {guideFields.map((item, index) => {
                  const vendorName = item?.vendorName;
                  const service = item?.service;
                  const isValid = !!(
                    item.id && item.service?.every((e) => e.id)
                  );
                  return (
                    <VendorAccordionItem
                      isValid={isValid}
                      formName="guideFeedback"
                      key={item.id}
                      vendorName={vendorName}
                      setValue={setValue}
                      index={index}
                      services={service}
                      watch={watch}
                      register={register}
                    />
                  );
                })}
              </div>
            </AccordionItem>
            <AccordionItem
              key="transport"
              aria-label={"transport"}
              title={<p className="font-semibold">Transport</p>}
              className="print-break"
            >
              {transportFields && transportFields.length > 0 ? (
                defaultQuestion
              ) : (
                <p className="text-center text-gray-500">No data</p>
              )}
              <div
                className={cn(
                  "my-4 divide-y-1",
                  transportFields && transportFields.length > 0 && "border"
                )}
              >
                {transportFields.map((item, index) => {
                  const vendorName = item.vendorName;
                  const service = item.service;
                  const isValid = !!(
                    item.id && item.service?.every((e) => e.id)
                  );
                  return (
                    <VendorAccordionItem
                      isValid={isValid}
                      formName="transportFeedback"
                      key={item.id}
                      vendorName={vendorName}
                      setValue={setValue}
                      index={index}
                      services={service}
                      watch={watch}
                      register={register}
                    />
                  );
                })}
              </div>
            </AccordionItem>
            <AccordionItem
              key="service"
              aria-label={"service"}
              title={<p className="font-semibold">Service</p>}
              className="print-break"
            >
              {serviceFields && serviceFields.length > 0 ? (
                defaultQuestion
              ) : (
                <p className="text-center text-gray-500">No data</p>
              )}
              <div
                className={cn(
                  "my-4 divide-y-1",
                  serviceFields && serviceFields.length > 0 && "border"
                )}
              >
                {serviceFields.map((item, index) => {
                  const vendorName = item.vendorName;
                  const service = item.service;
                  const isValid = !!(
                    item.id && item.service?.every((e) => e.id)
                  );
                  return (
                    <VendorAccordionItem
                      isValid={isValid}
                      formName="serviceFeedback"
                      key={item.id}
                      vendorName={vendorName}
                      setValue={setValue}
                      index={index}
                      services={service}
                      watch={watch}
                      register={register}
                    />
                  );
                })}
              </div>
            </AccordionItem>
            <AccordionItem
              key="flight"
              aria-label={"flight"}
              title={<p className="font-semibold">Flight</p>}
              className="print-break"
            >
              {flightFields && flightFields.length > 0 ? (
                defaultQuestion
              ) : (
                <p className="text-center text-gray-500">No data</p>
              )}
              <div
                className={cn(
                  "my-4 divide-y-1",
                  flightFields && flightFields.length > 0 && "border"
                )}
              >
                {flightFields.map((item, index) => {
                  const vendorName = item.vendorName;
                  const service = item.service;
                  const isValid = !!(
                    item.id && item.service?.every((e) => e.id)
                  );
                  return (
                    <VendorAccordionItem
                      isValid={isValid}
                      formName="flightFeedback"
                      key={item.id}
                      vendorName={vendorName}
                      setValue={setValue}
                      index={index}
                      services={service}
                      watch={watch}
                      register={register}
                    />
                  );
                })}
              </div>
            </AccordionItem>
          </Accordion>
          <div className="mt-4">
            <Button
              type="submit"
              color="primary"
              className="w-full text-lg print-hidden"
              isLoading={isPending}
            >
              Send Feedback
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
