"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

export function RefreshButton() {
  const router = useRouter()
  return <Button onClick={() => {router.refresh(); toast.success("Data refreshed successfully!")}}>Refresh</Button>
}