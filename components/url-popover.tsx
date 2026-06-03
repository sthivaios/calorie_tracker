'use client';

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { Link } from "lucide-react"
import { CopyButton } from "@/components/copy-button"

const UrlPopover = (props: {host: string}) => {

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="default">
          <Link />
        </Button>
      </PopoverTrigger>
      <PopoverContent side="bottom" align="end" className="w-min">
        <PopoverHeader className="flex flex-col items-center gap-2">
          <PopoverTitle className="font-bold">URLs for each tab</PopoverTitle>
          <PopoverDescription className="text-wrap text-center">You can use the URLs below to reach one of the tabs on the homepage directly.</PopoverDescription>
        </PopoverHeader>
        <div className="text-sm font-bold w-max">
          <div className="grid grid-cols-[auto_1fr_auto] items-center gap-x-2 gap-y-1">
            <p>Statistics:</p>
            <p className="text-accent">http://{props.host}/?tab=stats</p>
            <CopyButton text={`http://${props.host}/?tab=stats`} />

            <p>Meals:</p>
            <p className="text-accent">http://{props.host}/?tab=meals</p>
            <CopyButton text={`http://${props.host}/?tab=meals`} />

            <p>Log meal:</p>
            <p className="text-accent">http://{props.host}/?tab=log_meal</p>
            <CopyButton text={`http://${props.host}/?tab=log_meal`} />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export default UrlPopover