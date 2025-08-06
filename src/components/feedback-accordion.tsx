// "use client";

// import {
//   FeedbackType,
//   FlightRateType,
//   FlightType,
//   GuideServiceType,
//   GuideType,
//   HotelType,
//   MenuType,
//   RestaurantType,
//   RoomType,
//   ServiceRateType,
//   ServiceType,
//   TransportType,
//   VehicleType,
// } from "@/types/feedback";
// import React from "react";
// import { Accordion, AccordionItem, cn } from "@nextui-org/react";
// import * as _ from "lodash";
// import FeebackAccordionItem from "./feeback-accordion-item";

// type Props = {
//   feedbacks: (FeedbackType & {
//     hotel?: HotelType;
//     room?: RoomType;
//     restaurant?: RestaurantType;
//     menu?: MenuType;
//     guide?: GuideType;
//     guideService?: GuideServiceType;
//     transport?: TransportType;
//     vehicle?: VehicleType;
//     service?: ServiceType;
//     serviceRate?: ServiceRateType;
//     flight?: FlightType;
//     flightRate?: FlightRateType;
//   })[];
// };

// export default function FeedbackAccordion({ feedbacks }: Props) {
//   const defaultQuestion = "How would you rate the quality of our services?";

//   const categories = [
//     {
//       key: "hotel",
//       title: "Hotel",
//       data: _.map(
//         _.groupBy(
//           feedbacks.filter((f) => f.hotel),
//           (f) => f.hotel?.accommodationName
//         ),
//         (group, accommodationName) => ({
//           vendorName: accommodationName,
//           services: group.map((item) => ({
//             serviceName: item.room?.roomType,
//             rating: item.rating,
//             comment: item.comment,
//           })),
//         })
//       ),
//     },
//     {
//       key: "meal",
//       title: "Meal",
//       data: _.map(
//         _.groupBy(
//           feedbacks.filter((f) => f.restaurant),
//           (f) => f.restaurant?.restaurantName
//         ),
//         (group, restaurantName) => ({
//           vendorName: restaurantName,
//           services: group.map((item) => ({
//             serviceName: item.menu?.menuName,
//             rating: item.rating,
//             comment: item.comment,
//           })),
//         })
//       ),
//     },
//     {
//       key: "guide",
//       title: "Guide",
//       data: _.map(
//         _.groupBy(
//           feedbacks.filter((f) => f.guide),
//           (f) => f.guide?.guideName
//         ),
//         (group, guideName) => ({
//           vendorName: guideName,
//           services: group.map((item) => ({
//             serviceName: item.guideService?.guideServiceName,
//             rating: item.rating,
//             comment: item.comment,
//           })),
//         })
//       ),
//     },
//     {
//       key: "transport",
//       title: "Transport",
//       data: _.map(
//         _.groupBy(
//           feedbacks.filter((f) => f.transport),
//           (f) => f.transport?.transportName
//         ),
//         (group, transportName) => ({
//           vendorName: transportName,
//           services: group.map((item) => ({
//             serviceName: item.vehicle?.vehicleName,
//             rating: item.rating,
//             comment: item.comment,
//           })),
//         })
//       ),
//     },
//     {
//       key: "service",
//       title: "Service",
//       data: _.map(
//         _.groupBy(
//           feedbacks.filter((f) => f.service),
//           (f) => f.service?.serviceName
//         ),
//         (group, serviceName) => ({
//           vendorName: serviceName,
//           services: group.map((item) => ({
//             serviceName: item.serviceRate?.nameOfService,
//             rating: item.rating,
//             comment: item.comment,
//           })),
//         })
//       ),
//     },
//     {
//       key: "flight",
//       title: "Flight",
//       data: _.map(
//         _.groupBy(
//           feedbacks.filter((f) => f.flight),
//           (f) => f.flight?.flightName
//         ),
//         (group, flightName) => ({
//           vendorName: flightName,
//           services: group.map((item) => ({
//             serviceName: item.flightRate?.nameOfFlight,
//             rating: item.rating,
//             comment: item.comment,
//           })),
//         })
//       ),
//     },
//   ];

//   //   console.log(categories);
//   return (
//     <div>
//       <Accordion selectionMode="multiple" defaultExpandedKeys={["hotelRoom"]}>
//         {categories.map(({ key, title, data }) => (
//           <AccordionItem
//             key={key}
//             aria-label={key}
//             title={<p className="font-semibold">{title}</p>}
//           >
//             {data.length > 0 ? (
//               <>
//                 <p>{defaultQuestion}</p>
//                 <div className={cn("my-4 divide-y-1", "border")}>
//                   {data.map((item, index) => {
//                     return (
//                       <FeebackAccordionItem
//                         key={index}
//                         vendorName={item?.vendorName}
//                         comment=""
//                         services={item.services}
//                       />
//                     );
//                   })}
//                 </div>
//               </>
//             ) : (
//               <p className="text-center text-gray-500">No data</p>
//             )}
//           </AccordionItem>
//         ))}
//       </Accordion>
//     </div>
//   );
// }
