'use client';

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Meal } from "@/app/generated/prisma/client"
import React from "react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Trash } from "lucide-react"
import { deleteMeal } from "@/app/meal_actions"
import { toast } from "sonner"

export function DataTable(props: { data: Meal[] }) {

  const [showOnlyToday, setShowOnlyToday] = React.useState(true);

  const today = new Date()

  const todaysMeals = props.data.filter((meal) => {
    const d = new Date(meal.consumedAt)
    return (
      d.getFullYear() === today.getFullYear() &&
      d.getMonth() === today.getMonth() &&
      d.getDate() === today.getDate()
    )
  })

  async function handleDelete(id: string) {
    await deleteMeal(id);
  }

  return (
    <div>
      <Card className="mb-5 flex w-max flex-row items-center gap-2 p-1 transition duration-100 hover:bg-accent/10">
        <Switch
          checked={showOnlyToday}
          onCheckedChange={() => setShowOnlyToday(!showOnlyToday)}
        />
        <Label>Only show meals logged today</Label>
      </Card>
      <Table>
        <TableCaption>All of your logged meals</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Calories</TableHead>
            <TableHead>Consumed at</TableHead>
            <TableHead>Description</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {showOnlyToday
            ? todaysMeals.map((row) => (
                <TableRow
                  key={row.id}
                  className="hover:bg-accent/50 hover:text-white"
                >
                  <TableCell>{row.calories} kcal</TableCell>
                  <TableCell>{row.consumedAt.toLocaleString()}</TableCell>
                  <TableCell>{row.description ?? "-"}</TableCell>
                  <TableCell>
                    <Button
                      variant="destructive"
                      className="h-max px-4 py-1"
                      onClick={async () => {
                        await deleteMeal(row.id)
                        toast.success("Meal deleted successfully.")
                      }}
                    >
                      <Trash height={2} width={2} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            : props.data.map((row) => (
                <TableRow
                  key={row.id}
                  className="hover:bg-accent/50 hover:text-white"
                >
                  <TableCell>{row.calories} kcal</TableCell>
                  <TableCell>{row.consumedAt.toLocaleString()}</TableCell>
                  <TableCell>{row.description ?? "-"}</TableCell>
                  <TableCell>
                    <Button
                      variant="destructive"
                      className="h-max px-4 py-1"
                      onClick={async () => {
                        await deleteMeal(row.id)
                        toast.success("Meal deleted successfully.")
                      }}
                    >
                      <Trash height={2} width={2} />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
        </TableBody>
      </Table>
    </div>
  )
}