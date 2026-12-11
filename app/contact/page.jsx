import ContactPageClient from "@/components/contact/ContactPageClient"

export default async function ContactPage({ searchParams }) {
  const params = await searchParams
  const initialServiceParam = typeof params?.service === "string" ? params.service : ""
  return <ContactPageClient initialServiceParam={initialServiceParam} />
}
