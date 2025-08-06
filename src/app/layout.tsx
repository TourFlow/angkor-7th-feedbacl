import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/providers/providers";
import CopyRightFooter from "@/layouts/copyright-footer";
import { getDomain } from "@/lib/dev";
import { siteConfig } from "@/configs/site-configs";

export const metadata: Metadata = {
  title: {
    default: "Tourflow Feedback",
    template: `%s - ${siteConfig.name}`,
  },
  metadataBase: new URL(`${getDomain()}`),
  robots: "index, follow",
  keywords: "Tourflow System, Tourflow Feedback, Vendor Feedback",
  authors: [
    {
      name: siteConfig.author,
      url: new URL(`${getDomain()}`).href,
    },
  ],
  creator: siteConfig.author,
  alternates: {
    canonical: new URL(`${getDomain()}`).href,
  },
  other: {
    googlebot:
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    bingbot:
      "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`bg-gray-100 antialiased relative`}
        suppressHydrationWarning
      >
        <Providers>
          <div className="pt-14">
            <div className="p-4 max-w-5xl bg-white md:mx-auto mx-4 border rounded-2xl">
              <div className="flex gap-4 min-h-[80vh] mt-6">
                <div className="flex-1">{children}</div>
              </div>
            </div>
            <CopyRightFooter />
          </div>
        </Providers>
      </body>
    </html>
  );
}
