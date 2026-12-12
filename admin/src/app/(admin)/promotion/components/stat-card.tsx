import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function StatCard({ label, value, detail, icon: Icon, tone }: { label: string; value: string; detail: string; icon: LucideIcon; tone: string }) {
  return (
    <Card className="gap-0 border-border/80 bg-card py-0 shadow-sm shadow-black/5">
        <CardContent className="flex items-start gap-3 p-4">
            <span className={`flex size-9 shrink-0 items-center justify-center rounded-xl ${tone}`}>
                <Icon className="size-4" />
            </span>
            <div className="min-w-0">
                <p className="text-[10px] text-muted-foreground uppercase">{label}</p>
                <p className="mt-0.5 text-lg font-bold tracking-tight text-foreground">{value}</p>
                <p className="text-[10px] text-muted-foreground">{detail}</p>
            </div>
        </CardContent>
    </Card>
  )
}