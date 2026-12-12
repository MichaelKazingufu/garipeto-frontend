"use client"

import { TrendingUp } from "lucide-react"
import { Bar, BarChart, XAxis, YAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { ServiceChart } from "@/types/apiTypes"

export const description = "A mixed bar chart"



export function MostOrderedServices({data}:{data: ServiceChart}) {
  const chartData = [
    { browser: "complet", service: data.complet, fill: "var(--color-complet)" },
    { browser: "interieur", service: data.interieur, fill: "var(--color-interieur)" },
    { browser: "exterieur", service: data.exterieur, fill: "var(--color-exterieur)" },
    { browser: "moteur", service: data.moteur, fill: "var(--color-moteur)" },
  ].sort((a, b) => b.service - a.service);

  const chartConfig = {
    complet: {
      label: "Complet",
      color: "var(--chart-4)",
    },
    interieur: {
      label: "Interieur",
      color: "var(--chart-1)",
    },
    exterieur: {
      label: "Exterieur",
      color: "var(--chart-2)",
    },
    moteur: {
      label: "Moteur",
      color: "var(--chart-3)",
    },
  } satisfies ChartConfig
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xs">Service le plus demandé</CardTitle>
        <CardDescription className="text-[10px]">Type de service</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[180px]">
          <BarChart
            accessibilityLayer
            data={chartData}
            layout="vertical"
            margin={{
              left: 0,
              bottom: 0
            }}
            barSize={15}
            barCategoryGap={2}
          >
            <YAxis
              dataKey="browser"
              type="category"
              tickLine={false}
              tickMargin={1}
              axisLine={false}
              tickFormatter={(value) =>
                chartConfig[value as keyof typeof chartConfig]?.label
              }
            />
            <XAxis dataKey="service" type="number" hide />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="service" radius={5} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
