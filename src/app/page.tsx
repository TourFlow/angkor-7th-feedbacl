import { siteConfig } from "@/configs/site-configs";
import { gettingStartedFaq } from "@/constants/getting-started-faq";
import { Metadata } from "next";
import { FAQPageJsonLd } from "next-seo";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Share Your Feedback with Tourflow System",
  description:
    "Submit your valuable feedback and help us improve our services.",
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: "Share Your Feedback with Tourflow Feedback",
    description:
      "We value your feedback! Share your thoughts and suggestions to help us enhance our platform.",
    images: [{ url: "./dashboard-image.webp", alt: "Tourflow Dashboard" }],
  },
};

export const revalidate = 0;

export default function Home() {
  return notFound();
  // return (
  //   <>
  //     {/* faq */}
  //     {gettingStartedFaq?.length > 0 && (
  //       <FAQPageJsonLd
  //         scriptId="site-home-faq"
  //         useAppDir={true}
  //         mainEntity={gettingStartedFaq}
  //       />
  //     )}
  //     {/* end faq */}
  //   </>
  // );
}
