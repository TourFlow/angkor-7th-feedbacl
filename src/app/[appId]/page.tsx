import { getGuestVendorById } from "@/actions/create-feedback-action";
import VendorAccordion from "@/components/vendor-accordion";
import { notFound } from "next/navigation";
import React from "react";

export const revalidate = 0;

type Props = {
  params: Promise<{ appId: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function AppPage(props: Props) {
  const params = await props.params;
  const searchParams = await props.searchParams;
  const appId = params?.appId;
  const guestId = String(searchParams?.guest_id ?? "");

  if (!appId || !guestId) notFound();

  const itineraryData = await getGuestVendorById(appId, guestId);

  return (
    <main>
      <h1 className="text-2xl font-bold text-center">Feedback</h1>
      <div>
        <VendorAccordion
          itineraryData={itineraryData}
          appId={appId}
          guestId={guestId}
        />
      </div>
    </main>
  );
}
