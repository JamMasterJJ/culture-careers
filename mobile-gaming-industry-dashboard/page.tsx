import type { Metadata } from "next"
import MobileGamingDashboardClient from "./MobileGamingDashboardClient"

export const metadata: Metadata = {
  title: "Mobile Gaming Industry Dashboard",
  description:
    "Live weekly signals on mobile gaming revenue, hiring momentum, common roles, and leadership appearances.",
}

export default function MobileGamingIndustryDashboardPage() {
  return <MobileGamingDashboardClient />
}
