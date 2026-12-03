// free signals: https://194-242-56-10.sslip.io/m/gh
import { notFound } from "next/navigation"
import { DesignPreview } from "@/components/dev/DesignPreview"

export default function Page() {
  if (process.env.NODE_ENV !== "development") notFound()
  return <DesignPreview />
}
