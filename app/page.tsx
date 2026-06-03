'use server';

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Stats from "@/app/stats"

export default async function Page() {

  return (
    <div className="flex w-[50%] items-cneter justify-start">
      <Tabs defaultValue="stats" className="w-full">
        <TabsList className="w-full flex flex-row mb-10">
          <TabsTrigger value="stats" className="">Statistics</TabsTrigger>
          <TabsTrigger value="meals">Meals</TabsTrigger>
        </TabsList>
        <TabsContent value="stats">
          <Stats />
        </TabsContent>
        <TabsContent value="password">Change your password here.</TabsContent>
      </Tabs>
    </div>
  )
}
