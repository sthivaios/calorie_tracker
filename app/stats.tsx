"use server";

import { Card } from "@/components/ui/card"
import prisma from "@/lib/prisma"

function StatCard(props: { title: string; value: string; unit?: string }) {
  return (
    <Card className="flex flex-col items-center justify-center p-6 text-lg">
      <p>{props.title}</p>
      <p className="text-4xl font-extrabold text-accent">
        {props.value}
        {props.unit ? ` ${props.unit}` : ""}
      </p>
    </Card>
  )
}

const Stats = async () => {
  const start = new Date()
  start.setHours(0, 0, 0, 0)

  const end = new Date()
  end.setHours(23, 59, 59, 999)

  const meals = await prisma.meal.findMany({
    where: {
      consumedAt: {
        gte: start,
        lte: end,
      },
    },
  })

  let total_calories_consumed: number = 0
  meals.forEach((meal) => {
    total_calories_consumed += meal.calories
  })

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <h1 className="pb-20 text-center text-xl font-bold">
        DAILY DIETARY STATISTICS
        <br />
        <span className="font-normal italic">{new Date().toDateString()}</span>
      </h1>
      <div className="grid grid-cols-2 gap-6">
        <StatCard
          title="Gross Calorie Intake"
          value={total_calories_consumed.toString()}
          unit="kcal"
        />
        <StatCard
          title="Total Meals Consumed"
          value={meals.length.toString()}
        />
      </div>
    </div>
  )
}

export default Stats