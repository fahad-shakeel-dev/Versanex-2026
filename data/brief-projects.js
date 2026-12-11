export const briefProjects = [
  [
    "UK Wellness Clinic: Custom Booking System",
    "Patients struggled to book multi-practitioner appointments online without phone back-and-forth. We built a custom appointment booking system with service selection, staff schedules, live availability, and online payments.",
    "websites",
  ],
  [
    "AI Cold Calling Platform",
    "Sales teams spent hours dialing unqualified leads manually across separate tools. We built an AI voice outreach platform with automated Twilio number provisioning, scripted outbound calls, and call tracking.",
    "ai-automation",
  ],
  [
    "White-Label Agency SaaS",
    "Digital agencies needed one branded portal to manage resellers and client accounts without stitching together spreadsheets. We built a multi-tenant white-label SaaS platform with super admin, reseller, agency, and client portals.",
    "custom-systems",
  ],
  [
    "HRMS Fingerprint Attendance Kiosk",
    "Manual attendance logs caused payroll errors and buddy-punching across shifts. We built a biometric attendance kiosk integrated with a SecuGen fingerprint scanner and an automated attendance and payroll backend.",
    "custom-systems",
  ],
  [
    "Face Recognition Attendance Kiosk",
    "High-volume factory shift check-ins created queues at entry gates and inaccurate shift records. We built a camera-based face enrollment and recognition kiosk synced directly to factory attendance reports.",
    "ai-automation",
  ],
  [
    "DOMS: Distribution Order Management System",
    "Distributors managing thousands of retail shops struggled to reconcile delivery trips, warehouse stock, and daily cash ledgers. We built a Distribution Order Management System covering trips, warehouse inventory, customer ledgers, and reconciliation.",
    "custom-systems",
  ],
  [
    "AI Background Remover",
    "E-commerce sellers spent too much time and money manually cutting out product photos. We built an AI image background removal tool with clean edge refinement for fast catalog preparation.",
    "ai-automation",
  ],
  [
    "MaxCoat: Product Brand Website",
    "MaxCoat needed a fast online storefront to showcase its car and EV care range and accept direct orders. We built a responsive product brand website with structured collections, product pages, cart controls, and order tracking.",
    "websites",
  ],
].map(([title, description, category], index) => ({
  _id: `brief-project-${index}`,
  slug: `case-study-${index + 1}`,
  title,
  description,
  category,
  subCategory: category === "websites" ? "Websites" : category === "ai-automation" ? "AI & Automation" : "Custom Systems",
  homeImage: { url: "/placeholder.svg", alt: `${title} project preview` },
  images: [],
  isBriefProject: true,
}))
