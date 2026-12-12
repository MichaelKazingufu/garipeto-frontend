"use client"

import * as React from "react"
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Clock3,
  LocateFixed,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
} from "lucide-react"

import GeofencingForm from "@/app/(admin)/geofencing/components/geofencing-form"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { cn } from "@/lib/utils"
import MapComponent from "./components/map-component"

const overviewRows = [
  {
    name: "Aaron Smith",
    role: "Field Engineer",
    team: "North Crew",
    job: "Security Check",
    status: "On route",
    location: "9th Avenue",
  },
  {
    name: "Maya Patel",
    role: "Senior Technician",
    team: "West Crew",
    job: "Air Conditioner",
    status: "In progress",
    location: "Hudson Park",
  },
  {
    name: "Lucas Moore",
    role: "Field Supervisor",
    team: "Central Crew",
    job: "Safety Inspection",
    status: "Completed",
    location: "Midtown East",
  },
]

const statusStyles = {
  success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  secondary: "bg-slate-200 text-slate-700 dark:bg-slate-500/20 dark:text-slate-200",
  warning: "bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300",
  danger: "bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
}

function DashboardSelect({ value, options }: { value: string; options: string[] }) {
  return (
    <Select defaultValue={value}>
      <SelectTrigger className="h-10 w-[160px] justify-between rounded-lg border border-border/80 bg-background/80 text-xs text-foreground shadow-sm dark:bg-background/70">
        <SelectValue placeholder={value} />
      </SelectTrigger>
      <SelectContent>
        {options.map((option) => (
          <SelectItem key={option} value={option} className="text-[10px]">
            {option}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

export default function GeofencingPage() {
  return (
    <div className="space-y-5 p-4 md:p-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-lg font-bold">
            Field Crew Dashboard
          </h1>
          <p className="mt-1 text-xs text-muted-foreground">
            Real-time crew location and status monitoring
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-r bg-cyan-500  px-4 py-3 text-white">
          <div className="grid grid-cols-4 gap-3 text-center">
            {[
              { label: "Total Crew", value: 8 },
              { label: "Active", value: 4 },
              { label: "Emergency", value: 1 },
            ].map((item) => (
              <div key={item.label} className="min-w-[68px]">
                <div className="text-[10px] font-medium uppercase">
                  {item.label}
                </div>
                <div className="mt-1 text-2xl font-semibold leading-none">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-border/80 bg-card/80 px-3 py-2 text-sm text-muted-foreground shadow-sm backdrop-blur-sm">
          <span className="text-xs text-foreground">Crew Status:</span>
          <Badge variant="secondary" className="rounded-full border border-emerald-200 bg-emerald-100 px-2.5 py-1 text-[10px] text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-500/15 dark:text-emerald-300">
            Active
          </Badge>
        </div>
        <DashboardSelect value="Select" options={["Select", "Active", "Idle", "Offline"]} />
        <DashboardSelect value="Select" options={["Select", "Engineering", "Support", "Security"]} />
      </div>

      <div>
        <div className="overflow-hidden rounded-2xl border border-border/80 bg-card/80 shadow-sm">
            {/* <div className="relative h-[620px] overflow-hidden bg-[radial-gradient(circle_at_top_left,#f3f4f6_0%,#edf0f3_28%,#f5f5f5_100%)] dark:bg-[radial-gradient(circle_at_top_left,#1f2937_0%,#1c1f26_25%,#12151b_100%)]">
                <div className="absolute inset-0 opacity-70" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.16) 1px, transparent 1px)", backgroundSize: "110px 110px" }} />
                <div className="absolute inset-0 opacity-80" style={{ backgroundImage: "linear-gradient(120deg, transparent 0 16%, rgba(148,163,184,0.12) 16% 17%, transparent 17% 100%), linear-gradient(30deg, rgba(148,163,184,0.08) 0% 24%, transparent 24% 100%), linear-gradient(90deg, transparent 0 52%, rgba(148,163,184,0.12) 52% 53%, transparent 53% 100%)" }} />
                <div className="absolute right-5 top-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-background/80 text-foreground shadow-sm backdrop-blur-sm">
                    <LocateFixed className="h-5 w-5" />
                </div>
                </div>

                <div className="absolute bottom-5 right-5 flex flex-col gap-2">
                    <Button size="icon" variant="outline" className="h-11 w-11 rounded-xl border-border/80 bg-background/85 shadow-sm backdrop-blur-sm">
                        <Plus className="h-5 w-5" />
                    </Button>
                    <Button size="icon" variant="outline" className="h-11 w-11 rounded-xl border-border/80 bg-background/85 shadow-sm backdrop-blur-sm">
                        <Minus className="h-5 w-5" />
                    </Button>
                </div>
            </div> */}
            <MapComponent/>

            <div className="border-t border-border/80 bg-card/90 px-4 py-3">
                <div className="flex items-center justify-between gap-4">
                    <h2 className="text-lg font-semibold">Overview</h2>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg border border-border/70 bg-background/80 text-foreground">
                        <ArrowUpRight className="h-4 w-4" />
                    </Button>
                </div>
            </div>

          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border/80 bg-muted/25 hover:bg-muted/25">
                  <TableHead className="pl-5 text-[10px] font-medium text-muted-foreground">Name</TableHead>
                  <TableHead className="text-[10px] font-medium text-muted-foreground">Role</TableHead>
                  <TableHead className="text-[10px] font-medium text-muted-foreground">Team</TableHead>
                  <TableHead className="text-[10px] font-medium text-muted-foreground">Job</TableHead>
                  <TableHead className="text-[10px] font-medium text-muted-foreground">Current Task</TableHead>
                  <TableHead className="text-[10px] font-medium text-muted-foreground">Location</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {overviewRows.map((row) => (
                  <TableRow key={row.name} className="border-border/80 bg-transparent hover:bg-muted/20">
                    <TableCell className="pl-5 text-[10px] ">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-slate-300 to-slate-400 text-[10px] font-semibold text-slate-900 dark:from-slate-600 dark:to-slate-700 dark:text-slate-100">
                          {row.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>
                        <span className="font-medium text-foreground">{row.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-[10px]">{row.role}</TableCell>
                    <TableCell className="text-[10px]">{row.team}</TableCell>
                    <TableCell className="text-[10px]">{row.job}</TableCell>
                    <TableCell className="text-[10px]">
                      <Badge
                        variant="outline"
                        className={cn(
                          "rounded-full px-2.5 py-0.5 text-[10px] font-medium",
                          row.status === "On route" && "border-emerald-200 bg-emerald-100 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-500/15 dark:text-emerald-300",
                          row.status === "In progress" && "border-amber-200 bg-amber-100 text-amber-700 dark:border-amber-900/60 dark:bg-amber-500/15 dark:text-amber-300",
                          row.status === "Completed" && "border-slate-200 bg-slate-100 text-slate-700 dark:border-slate-700 dark:bg-slate-500/15 dark:text-slate-200",
                        )}
                      >
                        {row.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-[10px]">{row.location}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>

      <GeofencingForm />
    </div>
  )
}

