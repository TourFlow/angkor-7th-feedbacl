import { FAQStrapiType } from "./seo";

export type BlogType = {
  id: string;
  title: string;
  slug: string;
  description?: string;
  keywords?: string;
  image?: {
    data?: {
      attributes?: {
        url?: string;
        width?: number;
        height?: number;
        alternativeText?: string;
      };
    };
  };
  pubish_date?: string;
  content?: string;
  faq?: FAQStrapiType[];
};
