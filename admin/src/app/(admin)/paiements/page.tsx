"use client"

import { useEffect, useState } from "react"
import { StatCards } from "./components/stat-cards"
import { DataTable } from "./components/data-table"

import initialPaymentsData from "./data.json"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { getPayements } from "@/lib/features/paiements/paiementReducer"
import { DashboardPeriodEnum } from "@/enums"
import DasboardTabs from "../dashboard/components/dashboard-tabs"

type PaymentStatus = "Payé" | "En attente" | "Échoué" | "Remboursé";

export interface Payment {
  id: string
  customer: string
  avatar: string
  phone: string
  service: string
  amount: string
  method: string
  date: string
  status: PaymentStatus
}

export default function PaymentsPage() {
  const {loading,totalRevenue,totalPayments,successPayments,failedPayments,pendingPayments,payments} = useAppSelector(state => state.paiements)
  const dispatch = useAppDispatch()

  const load = async(period: DashboardPeriodEnum)=>{
    try {
      const response = await dispatch(getPayements(period))
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(()=>{
    load(DashboardPeriodEnum.DAY)
  },[])

  return (
    <div className="flex flex-col gap-6 px-4 lg:px-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Paiements</h1>
          <p className="text-xs text-muted-foreground">Surveillez et gérez tous les paiements et transactions des clients.</p>
        </div>
        <DasboardTabs getData={load}/>
      </header>
      <StatCards 
        totalRevenue={totalRevenue} 
        totalPayments={totalPayments} 
        successPayments={successPayments} 
        failedPayments={failedPayments} 
        pendingPayments={pendingPayments} />
      {/* <div className="grid gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">
        <section className="rounded-lg border bg-card p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Analyse des revenus</h2>
            <div className="flex rounded-md border bg-muted/40 p-0.5 text-[10px]">
              {['1W', '1M', '3M', '1Y'].map((period, index) => <span key={period} className={`rounded px-2 py-1 ${index === 0 ? 'bg-background font-medium shadow-sm' : 'text-muted-foreground'}`}>{period}</span>)}
            </div>
          </div>
          <div className="mt-5 flex h-48 items-end gap-2 border-b border-l px-4 pb-2 pt-8">
            {[35, 48, 42, 64, 56, 76, 68, 88, 72, 94, 82, 100].map((height, index) => <div key={index} className="flex-1 rounded-t-sm bg-primary/15" style={{ height: `${height}%` }} />)}
          </div>
          <div className="mt-2 flex justify-between pl-4 text-[10px] text-muted-foreground"><span>1 août</span><span>15 août</span><span>31 août</span></div>
        </section>
        <section className="rounded-lg border bg-card p-4">
          <h2 className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">Modes de paiement</h2>
          <div className="mx-auto mt-5 flex size-32 items-center justify-center rounded-full border-[10px] border-blue-500 border-r-emerald-500 border-b-blue-100 border-l-amber-400">
            <div className="text-center"><strong className="block text-lg">1,4 k</strong><span className="text-[9px] uppercase tracking-wide text-muted-foreground">Total</span></div>
          </div>
          <div className="mt-4 space-y-2 text-[10px]">
            {[['Mobile Money', '45%', 'bg-blue-500'], ['Carte', '30%', 'bg-indigo-300'], ['Espèces', '15%', 'bg-emerald-500'], ['Virement', '10%', 'bg-amber-500']].map(([label, value, color]) => <div key={label} className="flex items-center justify-between"><span className="flex items-center gap-2"><i className={`size-1.5 rounded-full ${color}`} />{label}</span><span>{value}</span></div>)}
          </div>
        </section>
      </div> */}
      <DataTable payments={payments}/>
      </div>
  )
}
