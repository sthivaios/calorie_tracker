"use server";

import { Card } from "@/components/ui/card"
import prisma from "@/lib/prisma"
import { Progress } from "@/components/ui/progress"
import { EditDailyLimit } from "@/app/edit_daily_limit"

function StatCard(props: { title: string; value: string; unit?: string }) {
  return (
    <Card className="flex flex-col items-center justify-center p-6 text-lg transition duration-100 hover:bg-accent/10">
      <p>{props.title}</p>
      <p className="text-4xl font-extrabold text-accent">
        {props.value}
        {props.unit ? ` ${props.unit}` : ""}
      </p>
    </Card>
  )
}

function CalorieLimitCard(props: { consumed: number; max_allowed: number; unit?: string }) {
  const percentage_of_limit_consumed = (props.consumed * 100) / props.max_allowed;

  return (
    <Card className="flex flex-col items-center justify-center p-6 text-lg transition duration-100 hover:bg-accent/10 col-span-2">
      <p>Daily Calorie Intake Progress</p>
      <p className="text-4xl font-extrabold text-accent">
        {props.consumed}/{props.max_allowed}
      </p>
      <Progress value={percentage_of_limit_consumed} />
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

  const daily_calorie_limit = await prisma.kVP.findUnique({
    where: {
      id: "daily_calorie_limit"
    }
  })

  return (
    <div className="flex w-full flex-col items-center justify-center gap-10">
      <h1 className="text-center text-xl font-bold">
        DAILY DIETARY STATISTICS
        <br />
        <span className="font-normal italic">{new Date().toDateString()}</span>
      </h1>
      <div className="grid grid-cols-2 gap-6">
        <CalorieLimitCard
          consumed={total_calories_consumed}
          max_allowed={
            daily_calorie_limit ? Number(daily_calorie_limit.value) : 0
          }
        />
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
      <EditDailyLimit
        current_daily_limit={
          daily_calorie_limit ? Number(daily_calorie_limit.value) : 0
        }
      />
    </div>
  )
}

export default Stats