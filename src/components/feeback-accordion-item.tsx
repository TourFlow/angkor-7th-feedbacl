// "use client";

// import { feedbackStatus } from "@/constants/feedback-status";
// import { Button } from "@nextui-org/react";
// import React from "react";

// type Props = {
//   vendorName: string;
//   comment?: string;
//   services: {
//     serviceName?: string;
//     rating?: string;
//     comment?: string;
//   }[];
// };

// export default function FeebackAccordionItem({
//   vendorName,
//   services,
//   comment,
// }: Props) {
//   const defaultComment = "Your Comment (Optional)";
//   const defaultPlaceholder =
//     "Anything you would like to add? Your input is valuable to us";
//   return (
//     <div className="grid grid-cols-1 md:grid-cols-3 divide-x-1">
//       <div className="p-4 font-semibold">{vendorName}</div>
//       <div className="col-span-2 divide-y-1">
//         {services.map((item, index) => {
//           return (
//             <div key={index} className="p-4">
//               <p>{item.serviceName}</p>
//               <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-10 gap-4 mt-2 mb-6">
//                 {feedbackStatus.map((status) => (
//                   <Button
//                     key={status.value}
//                     radius="full"
//                     isIconOnly
//                     color={
//                       parseFloat(item?.rating?.toString() || "0") ===
//                       status.value
//                         ? "primary"
//                         : "default"
//                     }
//                   >
//                     {status.value}
//                   </Button>
//                 ))}
//               </div>
//               <div className="mb-2">Comment: {item.comment}</div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }
