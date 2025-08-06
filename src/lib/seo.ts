import { FAQStrapiType } from "@/types/seo";

export const convertFAQ = (faqs: FAQStrapiType[]) => {
  if (faqs.length <= 0) {
    return [];
  }

  return faqs?.map((faq) => ({
    questionName: faq?.question_name,
    acceptedAnswerText: faq?.accepted_answer_text,
  }));
};
