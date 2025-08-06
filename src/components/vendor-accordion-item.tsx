"use client";

import { feedbackStatus } from "@/constants/feedback-status";
import { Button, Textarea } from "@nextui-org/react";
import {
  UseFormRegister,
  UseFormSetValue,
  UseFormWatch,
} from "react-hook-form";

type Props = {
  isValid: boolean;
  formName: string;
  vendorName?: string;
  index: number;
  services: {
    id?: string;
    serviceName?: string;
    comment?: string | undefined;
    rating?: number | undefined;
  }[];
  setValue: UseFormSetValue<any>;
  watch: UseFormWatch<any>;
  register: UseFormRegister<any>;
};

export default function VendorAccordionItem({
  formName,
  services,
  vendorName,
  setValue,
  index,
  watch,
  register,
  isValid,
}: Props) {
  const defaultComment = "Your Comment (Optional)";
  const defaultPlaceholder =
    "Anything you would like to add? Your input is valuable to us";

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 divide-x-1">
      <div className="p-4 font-semibold">{vendorName}</div>
      <div className="col-span-2 p-4">
        <div>
          {services.map((room, roomIndex) => {
            return (
              <div key={roomIndex}>
                <p>{room?.serviceName}</p>
                <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-10 gap-4 mt-2 mb-6">
                  {feedbackStatus.map((status) => (
                    <Button
                      isDisabled={!isValid}
                      key={status.value}
                      radius="full"
                      isIconOnly
                      color={
                        watch(
                          `${formName}.${index}.service.${roomIndex}.rating`
                        ) === status.value
                          ? "primary"
                          : "default"
                      }
                      onClick={() =>
                        setValue(
                          `${formName}.${index}.service.${roomIndex}.rating`,
                          status.value
                        )
                      }
                    >
                      {status.value}
                    </Button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
        <div>
          <Textarea
            {...register(`${formName}.${index}.comment`)}
            disableAnimation
            disableAutosize
            variant="flat"
            label={defaultComment}
            labelPlacement="outside"
            placeholder={defaultPlaceholder}
            rows={7}
          />
        </div>
      </div>
    </div>
  );
}
