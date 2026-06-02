"use server";

import prisma from "@/lib/prisma"
import { Card } from "@/components/ui/card"

const Page = async () => {
  const meals = await prisma.meal.findMany();

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <p>Meals page</p>
      {
        meals.length > 0 ? meals.map((meal) => (
          <Card key={meal.id}>
            <p>Meal description: {meal.description}</p>
            <p>Meal calories: {meal.calories}</p>
            <p>Meal consumed at: {meal.consumedAt.toISOString()}</p>
          </Card>
        )) : "No meals found"
      }
    </div>
  )
}

export default Page