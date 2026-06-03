"use server";

import prisma from "@/lib/prisma"
import { revalidatePath } from "next/cache"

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
  });

  revalidatePath("/");

  return response;
}

export async function deleteMeal(
  id: string
) {
  const response = await prisma.meal.delete({
    where: {
      id: id,
    }
  });

  revalidatePath("/")

  return response;
}

export async function updateDailyCalorieLimit(new_value: number) {
  const response = await prisma.kVP.upsert({
    where: { id: "daily_calorie_limit" },
    update: { value: new_value.toString() },
    create: { id: "daily_calorie_limit", value: new_value.toString() },
  })

  revalidatePath("/")

  return response
}