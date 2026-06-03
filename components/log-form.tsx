"use client"

import { useState } from "react"
import { format } from "date-fns"
import { ArrowDown, CalendarIcon, ChevronDown, ChevronUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { logNewMeal } from "@/app/meal_actions"
import { toast } from "sonner"

export function MealLogForm() {
  const [kcal, setKcal] = useState("")
  const [description, setDescription] = useState("")
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined)
  const [timeValue, setTimeValue] = useState("00:00")
  const [dateAccordionOpen, setDateAccordionOpen] = useState(false);

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const logMeal = async (dateTime: Date) => {
    if (!kcal || isNaN(Number(kcal))) {
      toast.warning("Please enter a valid calorie number!")
      return
    }

    await logNewMeal(Number(kcal), description.trim(), dateTime);

    setKcal("")
    setDescription("")
    setSelectedDate(undefined)
    setTimeValue("")
  }

  const handleLogNow = async () => {
    await logMeal(new Date())
  }

  const handleLogAtDateTime = async () => {
    if (!selectedDate) {
      alert("Please select a date")
      if (!dateAccordionOpen) {
        setDateAccordionOpen(true);
      }
      return
    }

    const finalDate = new Date(selectedDate)
    if (timeValue) {
      const [hours, minutes] = timeValue.split(":").map(Number)
      finalDate.setHours(hours, minutes, 0, 0)
    }

    await logMeal(finalDate)
  }

  return (
    <div className="w-full max-w-md space-y-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="kcal">Calories (kcal)</Label>
          <Input
            id="kcal"
            type="number"
            placeholder="Enter calories"
            value={kcal}
            onChange={(e) => setKcal(e.target.value)}
            min="0"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description (optional)</Label>
          <Textarea
            id="description"
            placeholder="What did you eat?"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label className="">Custom Date & Time (optional)</Label>
          <div className="flex gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "flex-1 justify-start text-left font-normal",
                    !selectedDate && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={setSelectedDate}
                />
              </PopoverContent>
            </Popover>
            <Input
              type="time"
              value={timeValue}
              onChange={(e) => setTimeValue(e.target.value)}
              className="w-28"
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={async () => {
            await handleLogNow()
            toast.success("Meal logged successfully.")
          }}
          className="flex-1"
          disabled={kcal == ""}
        >
          Log Now
        </Button>
        <Button
          onClick={async () => { await handleLogAtDateTime(); toast.success("Meal logged successfully.")}}
          variant="outline"
          className="flex-1"
          disabled={kcal == "" || !selectedDate}
        >
          Log at Date/Time
        </Button>
      </div>
    </div>
  )
}