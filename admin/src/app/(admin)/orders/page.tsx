"use client"

import { useEffect } from "react"
import { DataTable } from "./components/data-table"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { useTopLoader } from "nextjs-toploader"
import StatsHeader from "./components/stats-header"
import { getMoreOrders, getOrders } from "@/lib/features/orders/ordersReducer"
export default function OrdersPage() {

    // init redux
    const{orders, total, cancelled, completed, pending, nextCursor, hasMore, loading} = useAppSelector((state)=> state.orders)
    const dispatch = useAppDispatch()

    // top loader hook
    const loader = useTopLoader()

    const load = async ()=>{
      // if not present, start loader and fetch data
      loader.start()
      await dispatch(getOrders())
      loader.done()
    }
    const loadMore = async (cursor: number | null)=>{
      // if not present, start loader and fetch data
      loader.start()
      await dispatch(getMoreOrders(cursor))
      loader.done()
    }

    useEffect(()=>{
      load()
    },[])

    const stats = {
      total: total,
      completed: completed,
      pending: pending,
      cancelled: cancelled
  }

    

  return (
    <>
      {/* Page Header */}
      <div className="flex flex-col gap- px-4 md:px-6">
        <h1 className="text-lg font-bold tracking-tight">Les Commandes</h1>
        <p className="text-muted-foreground text-xs">
          Restez au courant de toutes commandes  .
        </p>
      </div>

      {/* Desktop view */}
      <div className=" h-full flex-1 flex-col space-y-6 px-4 md:px-6 md:flex">
        {/* Stats Cards */}
        <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
          <StatsHeader data={stats} />
        </div>

        {/* Data Table */}
        <DataTable 
          loading={loading}
          orders={orders}
          load={load}
          loadMore={loadMore}
          nextCursor={nextCursor}
          hasMore={hasMore}
        />
      </div>
    </>
  )
}
