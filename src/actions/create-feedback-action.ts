"use server";

import { getTourflowSystemDomain } from "@/lib/dev";
import { FeedbackType } from "@/types/feedback";
import { ItineraryType } from "@/types/itinerary";
import { CreateGuestFeedbackPublicModel } from "@/types/vendor";
import axios from "axios";

export async function createFeedback(data: CreateGuestFeedbackPublicModel) {
  try {
    await axios({
      url: `${getTourflowSystemDomain()}/api/public/guest-feedback`,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      data: data,
    }).then((res) => res.data);
    return {
      ok: true,
      message: "Send successful! Thank you for your feedback",
    };
  } catch (e) {
    const error = e as Error;
    return {
      ok: false,
      message: error.message,
    };
  }
}

export async function getGuestVendorById(appId: string, guestId: string) {
  try {
    const res = await axios({
      url: `${getTourflowSystemDomain()}/api/public/itinerary-by-guest`,
      params: { appId, guestId },
      method: "GET",
    });

    const data: ItineraryType[] = res.data;
    return data || [];
  } catch (error) {
    return [];
  }
}

export async function getFeedbackByGuest(appId: string, guestId: string) {
  try {
    const res = await axios({
      url: `${getTourflowSystemDomain()}/api/public/guest-feedback-by-guest`,
      params: { appId, guestId },
      method: "GET",
    });

    const data: FeedbackType[] = res.data;
    return data || [];
  } catch (error) {
    return [];
  }
}
