'use client';

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import React from "react"
import { updateDailyCalorieLimit } from "@/app/meal_actions"
import { toast } from "sonner"

export function EditDailyLimit(props: { current_daily_limit: number }) {
  const [value, setValue] = React.useState<number>(props.current_daily_limit);
  const [sheetOpen, setSheetOpen] = React.useState<boolean>(false);

  const handle_save_changes = async () => {
    await updateDailyCalorieLimit(value);
  }

  return (
    <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
      <SheetTrigger asChild>
        <Button variant="default">Adjust daily calorie limit</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Adjust daily calorie limit</SheetTitle>
          <SheetDescription>
            Set your desired daily calorie intake limit.
          </SheetDescription>
        </SheetHeader>
        <div className="grid flex-1 auto-rows-min gap-6 px-4">
          <div className="grid gap-3">
            <Label htmlFor="sheet-demo-name">Daily calorie limit (kcal)</Label>
            <Input
              id="sheet-demo-name"
              value={value}
              type="number"
              onChange={(event) => setValue(Number(event.target.value))}
            />
          </div>
        </div>
        <SheetFooter>
          <Button
            disabled={value == props.current_daily_limit || value < 1}
            onClick={async () => {
              await handle_save_changes()
              setSheetOpen(false)
              toast.success(`Daily calorie limit updated!`, {
                description: `New limit: ${value} kcal`,
              })
            }}
          >
            Save changes
          </Button>
          <SheetClose asChild>
            <Button
              variant="outline"
              onClick={() => {
                setValue(props.current_daily_limit)
              }}
            >
              Cancel
            </Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}