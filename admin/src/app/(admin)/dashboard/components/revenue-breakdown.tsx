"use client"

import * as React from "react"
import { Label, Pie, PieChart, Sector } from "recharts"
import type { PieSectorDataItem } from "recharts/types/polar/Pie"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartStyle, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { useEffect, useId, useMemo, useState } from "react"
import { useAppDispatch } from "@/lib/hooks"
import { getDashboardData } from "@/lib/features/dashboard/dashboardReducer"
import { IndicatorPieType } from "@/types/apiTypes"

const chartConfig = {
  revenue: {
    label: "Revenue",
  },
  amount: {
    label: "Amount",
  },
  completed: {
    label: "Terminées",
    color: "var(--chart-2)",
  },
  pending: {
    label: "En cours...",
    color: "var(--chart-1)",
  },
  cancelled: {
    label: "Annulées",
    color: "var(--chart-3)",
  },
  others: {
    label: "Autres",
    color: "var(--chart-4)",
  },
}

export function RevenueBreakdown({data}:{data: IndicatorPieType}) {
  const id = useId()
  const [activeCategory, setActiveCategory] = useState("completed")
  const dispatch = useAppDispatch()

  const revenueData = [
    { category: "completed", value: data?.completedOrders, amount: data?.completedOrders, fill: "var(--color-completed)" },
    { category: "pending", value: data?.pendingOrders, amount: data?.pendingOrders, fill: "var(--color-pending)" },
    { category: "cancelled", value: data?.cancelledOrders, amount: data?.cancelledOrders, fill: "var(--color-cancelled)" },
    { category: "others", value: data?.otherOrders, amount: data?.otherOrders, fill: "var(--color-others)" },
  ]

  // const revenueData = useMemo(() => {
  //   const rawData = [
  //     {
  //       category: "completed",
  //       value: Number(data.completedOrders),
  //       amount: Number(data.completedOrders),
  //       fill: "var(--color-completed)",
  //     },
  //     {
  //       category: "pending",
  //       value: Number(data.pendingOrders),
  //       amount: Number(data.pendingOrders),
  //       fill: "var(--color-pending)",
  //     },
  //     {
  //       category: "cancelled",
  //       value: Number(data.cancelledOrders),
  //       amount: Number(data.cancelledOrders),
  //       fill: "var(--color-cancelled)",
  //     },
  //     {
  //       category: "others",
  //       value: Number(data.otherOrders),
  //       amount: Number(data.otherOrders),
  //       fill: "var(--color-others)",
  //     },
  //   ];

  //   const total = rawData.reduce((sum, item) => sum + item.value, 0);

  //   if (total === 0) {
  //     return [
  //       {
  //         category: "empty",
  //         value: 1,
  //         amount: 1,
  //         fill: "var(--muted)",
  //       },
  //     ];
  //   }

  //   return rawData;
  // }, [data]);

  const activeIndex =  useMemo(() => {
    const index = revenueData.findIndex((item) => item.category === activeCategory)
    return index === -1 ? 0 : index
  }, [activeCategory])


  

  return (
    <Card data-chart={id} className="flex flex-col cursor-pointer">
      <ChartStyle id={id} config={chartConfig} />
      <CardHeader className="flex flex-col space-y-2 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
        <div>
          <CardTitle className="text-xs">Indicateur des commandes</CardTitle>
          <CardDescription className="text-[10px]">Distribution des commandes par statut</CardDescription>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          <div className="flex justify-center">
            {data.totalOrders === 0 ? (
              <div className="flex items-center justify-center h-full">
                <div className="h-[140px] w-[140px] rounded-full border-[20px] border-muted" />
              </div>
            ):(
              <ChartContainer
                id={id}
                config={chartConfig}
                className="mx-auto aspect-square w-full max-w-[300px]"
              >
                <PieChart>
                  <ChartTooltip
                    cursor={false}
                    content={<ChartTooltipContent hideLabel />}
                  />
                  <Pie
                    data={revenueData}
                    dataKey="amount"
                    nameKey="category"
                    innerRadius={70}
                    strokeWidth={5}
                    activeShape={({
                      outerRadius = 0,
                      ...props
                    }: PieSectorDataItem) => (
                      <g>
                        <Sector {...props} outerRadius={outerRadius + 10} />
                        <Sector
                          {...props}
                          outerRadius={outerRadius + 25}
                          innerRadius={outerRadius + 12}
                        />
                      </g>
                    )}
                  >
                    <Label
                      content={({ viewBox }) => {
                        if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                          return (
                            <text
                              x={viewBox.cx}
                              y={viewBox.cy}
                              textAnchor="middle"
                              dominantBaseline="middle"
                            >
                              <tspan
                                x={viewBox.cx}
                                y={viewBox.cy}
                                className="fill-foreground text-lg font-bold"
                              >
                                {data.totalOrders} 
                              </tspan>
                              <tspan
                                x={viewBox.cx}
                                y={(viewBox.cy || 0) + 24}
                                className="fill-muted-foreground text-[10px]"
                              >
                                Commandes
                              </tspan>
                            </text>
                          )
                        }
                      }}
                    />
                  </Pie>
                </PieChart>
              </ChartContainer>
            )}
          </div>

          <div className="flex flex-col justify-center space-y-4">
            {revenueData.map((item, index) => {
              const config = chartConfig[item.category as keyof typeof chartConfig]
              const isActive = index === activeIndex

              return (
                <div
                  key={item.category}
                  className={`flex items-center justify-between p-3 rounded-lg transition-colors cursor-pointer ${
                    isActive ? 'bg-muted' : 'hover:bg-muted/50'
                  }`}
                  onClick={() => setActiveCategory(item.category)}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-3 w-3 shrink-0 rounded-full"
                      style={{
                        backgroundColor: `var(--color-${item.category})`,
                      }}
                    />
                    <span className="font-medium text-xs">{config?.label}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">{item.value}</div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
