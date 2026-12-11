import InformationPage from "@/components/information/InformationPage"
import { faqData } from "@/data/information-pages"
import StructuredData from "@/components/seo/StructuredData"

export default function FAQsPage() {
  return (
    <>
    <StructuredData data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqData.flatMap(category => category.questions).map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
    <InformationPage
      path="/faqs"
      eyebrow="A little more clarity"
      title="Frequently asked questions."
      intro="From the first conversation to the final delivery, find answers to common questions about working with VersaNex."
      sections={faqData.map((category, index) => ({ id: "faq-topic-" + (index + 1), title: category.category, questions: category.questions }))}
      contactTitle="Still have a question?"
      contactCopy="Tell us what you have in mind. Our team can help you understand the next steps for your project."
    />
    </>
  )
}
