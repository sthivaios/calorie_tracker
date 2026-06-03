"use server";

import prisma from "@/lib/prisma"

export async function logNewMeal(
  calories: number,
  description?: string,
  date?: Date
) {
  const response = await prisma.meal.create({
    data: {
      consumedAt: date ?? new Date(),
      calories,
      description,
    },
  })

  return response
}
