import { getFeedbackByGuest } from "@/actions/create-feedback-action";
// import FeedbackAccordion from "@/components/feedback-accordion";
import { notFound } from "next/navigation";
import React from "react";

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function FeedbackDetailPage(props: Props) {
  const searchParams = await props.searchParams;

  const guestId = String(searchParams?.guest_id ?? "");
  const appId = String(searchParams?.app_id ?? "");

  if (!appId || !guestId) return notFound();

  const feedbacks = await getFeedbackByGuest(appId, guestId);

  return (
    <main>
      <h1 className="text-2xl font-bold text-center">Feedback</h1>
      {/* <div>
        <FeedbackAccordion feedbacks={feedbacks} />
      </div> */}
    </main>
  );
}
