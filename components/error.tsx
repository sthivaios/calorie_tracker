import { ChevronDownIcon, TriangleAlert } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

export function ErrorDisplay(props: {error: Error}) {
  return (
    <div className="mt-20 flex w-full flex-col items-center justify-center gap-5">
      <TriangleAlert height={60} width={60} />
      <p className="text-center text-xl">
        There was an error while attempting to connect to the database.
        <br />
        Please consult the documentation.
      </p>
      <Card className="mx-auto w-[20%]">
        <CardContent>
          <Collapsible className="flex flex-col items-center justify-center gap-2">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="group w-full">
                Error details
                <ChevronDownIcon className="ml-auto group-data-[state=open]:rotate-180" />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col items-start gap-2 p-2.5 pt-0 text-sm">
              <div className="flex flex-col items-center justify-center gap-3">
                <div className="flex flex-col justify-center gap-1">
                  <p className="italic">
                    <span className="font-bold not-italic">Error code:</span>{" "}
                    {props.error.name}
                  </p>
                  <p className="italic">
                    <span className="font-bold not-italic">Message:</span>{" "}
                    {props.error.message}
                  </p>
                </div>
                {/*<Button>Documentation</Button>*/}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </CardContent>
      </Card>
    </div>
  )
}
