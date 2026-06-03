"use client"

import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Copy } from "lucide-react"


export function CopyButton({ text }: { text: string }) {
  return (
    <Button
      variant="default"
      size="sm"
      className="m-0 px-2 py-0"
      onClick={() => {
        navigator.clipboard.writeText(text);
        toast.success("URL copied to clipboard!");
      }}
    >
      <Copy />
    </Button>
  )
}
