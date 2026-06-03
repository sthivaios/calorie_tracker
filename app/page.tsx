'use server';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Stats from "@/app/stats"
import { DataTable } from "@/app/data_table"
import prisma from "@/lib/prisma"
import { MealLogForm } from "@/components/log-form"
import { RefreshButton } from "@/components/refresh-button"
import { tryCatch } from "@/lib/try-catch"
import { ErrorDisplay } from "@/components/error"

export default async function Page({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const { tab = "stats" } = await searchParams

  const { data, error } = await tryCatch(
    prisma.meal.findMany({
      orderBy: {
        consumedAt: "desc",
      },
    })
  )

  if (error) {
    return <ErrorDisplay error={error} />
  }

  return (
    <div className="items-cneter flex w-[50%] justify-start">
      <Tabs defaultValue={tab} className="w-full">
        <div className="mb-10 flex flex-row items-center gap-2">
          <TabsList className="flex w-full flex-row">
            <TabsTrigger value="stats" className="">
              Statistics
            </TabsTrigger>
            <TabsTrigger value="meals">Meals</TabsTrigger>
            <TabsTrigger value="log_meal">Log Meal</TabsTrigger>
          </TabsList>
          <RefreshButton />
        </div>
        <TabsContent value="stats">
          <Stats />
        </TabsContent>
        <TabsContent value="meals" className="">
          <div className="w-max-[90%]">
            <DataTable data={data} />
          </div>
        </TabsContent>
        <TabsContent
          value="log_meal"
          className="flex flex-col items-center gap-10"
        >
          <h1 className="text-xl font-bold">LOG NEW MEAL</h1>
          <MealLogForm />
        </TabsContent>
      </Tabs>
    </div>
  )
}
