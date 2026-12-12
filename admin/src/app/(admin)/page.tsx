"use client"

import { MetricsOverview } from "./dashboard/components/metrics-overview"
import { SalesChart } from "./dashboard/components/sales-chart"
import { RevenueBreakdown } from "./dashboard/components/revenue-breakdown"
import DasboardTabs from "./dashboard/components/dashboard-tabs"
import { MostOrderedServices } from "./dashboard/components/most-ordered-services"
import { useEffect, useState } from "react"
import { useAppDispatch } from "@/lib/hooks"
import { getDashboardData } from "@/lib/features/dashboard/dashboardReducer"
import { DashboardPeriodEnum } from "@/enums"
import { DashboardType } from "@/types/apiTypes"

export default function Dashboard2() {
  const dispatch = useAppDispatch()
  const [data,setData] = useState<DashboardType | null>(null)

  const fetchData = async(period: DashboardPeriodEnum )=> {
    try {
      const response = await dispatch(getDashboardData(period)).unwrap()
      setData(response)
      
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
    }
  }

  useEffect(()=>{
    fetchData(DashboardPeriodEnum.DAY)
  },[])

  return (
    <div className="flex-1 space-y-6 px-6 pt-0">
        {/* Main Dashboard Grid */}
      <div className="@container/main space-y-6">
        {/* Top Row - Key Metrics */}
        <DasboardTabs getData={fetchData}/>

        {data && <MetricsOverview data={data.metrics} />}
        

        {/* Second Row - Charts in 6-6 columns */}
        <div className="grid gap-6 grid-cols-2 @5xl:grid-cols-2">
          {/* <SalesChart /> */}
          {data && <MostOrderedServices data={data.serviceChart} />}
          {data && <RevenueBreakdown data={data.indicator} />}
        </div>
      </div>
    </div>
  )
}
