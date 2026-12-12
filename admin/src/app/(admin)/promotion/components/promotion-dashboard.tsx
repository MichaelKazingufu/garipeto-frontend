"use client"

import { useMemo, useState } from "react"
import { Bell, CalendarDays, Percent, Plus, Tag, Ticket, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PromotionForm } from "./promotion-form"
import { promotionTabs, promotions, type PromotionType } from "./promotion-data"
import { PromotionDataTable } from "./promotion-data-table"
import { StatCard } from "./stat-card"

export function PromotionDashboard() {
  const [activeType, setActiveType] = useState<PromotionType>("all")
  const visiblePromotions = useMemo(
    () =>
      activeType === "all"
        ? promotions
        : promotions.filter((item) => item.type === activeType),
    [activeType]
  )

  return (
    <main className="min-h-full bg-background px-4 py-5 text-foreground md:px-6 lg:px-8">
        <div className="mx-auto max-w-[1440px] space-y-5">
            <header className="flex flex-wrap items-start justify-between gap-4">
            <div>
                <h1 className="text-lg font-bold tracking-tight text-foreground">
                Promotions
                </h1>
                <p className="mt-1 text-[10px] text-muted-foreground">
                Gérez vos réductions, offres spéciales et programmes de fidélité
                pour attirer et fidéliser vos clients.
                </p>
            </div>
            </header>

            <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                <StatCard
                    label="Promotions actives"
                    value="6"
                    detail="sur 8 au total"
                    icon={Tag}
                    tone="bg-blue-100 text-blue-600 dark:bg-blue-950/50 dark:text-blue-300"
                />
                <StatCard
                    label="Réductions disponibles"
                    value="3"
                    detail="types différents"
                    icon={Percent}
                    tone="bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-300"
                />
                <StatCard
                    label="Programme fidélité"
                    value="1"
                    detail="actif"
                    icon={Users}
                    tone="bg-violet-100 text-violet-600 dark:bg-violet-950/50 dark:text-violet-300"
                />
            </section>

            <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.65fr)_minmax(340px,0.95fr)] mt-6">
                <section className="space-y-3">
                    <Tabs
                        value={activeType}
                        onValueChange={(value) => setActiveType(value as PromotionType)}
                        className="w-full "
                    >
                        <TabsList className="grid h-auto w-full grid-cols-2 gap-1 rounded-lg border border-border bg-card p-1 shadow-sm sm:grid-cols-3">
                            {promotionTabs.map(({ value, label, icon: Icon }) => (
                                <TabsTrigger
                                    key={value}
                                    value={value}
                                    className=" gap-2 text-[10px] data-[state=active]:bg-blue-50 data-[state=active]:text-blue-600 dark:data-[state=active]:bg-blue-950/50 dark:data-[state=active]:text-blue-300"
                                >
                                    <Icon className="size-3.5" />
                                    {label}
                                </TabsTrigger>
                            ))}
                        </TabsList>
                    </Tabs>
                    <PromotionDataTable
                        activeType={activeType}
                        items={visiblePromotions}
                    />
                </section>
                <PromotionForm />
            </div>
        </div>
    </main>
  )
}