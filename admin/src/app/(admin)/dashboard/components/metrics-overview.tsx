"use client"

import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  ShoppingCart, 
  BarChart3, 
  ExternalLink
} from "lucide-react"
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MetricsType } from "@/types/apiTypes"
import { useRouter } from "next/navigation"



export function MetricsOverview({data}:{data: MetricsType}) {
  const router = useRouter()

  const metrics = [
    {
      title: "Revenue Total",
      value: `${data.revenue} $`,
      route: "/paiements"
    },
    {
      title: "Commandes",
      value: data.totalOrders,
      route: "/orders"
    },
    {
      title: "Clients",
      value: data.clientsCount,
      route: "/clients"
    },
    {
      title: "Laveurs",
      value: data.washersCount,
      route: "/washers"
    },
  ]
  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs grid gap-4 sm:grid-cols-2 @2xl:grid-cols-4">
      {metrics.map((metric) => {
        
        return (
          <Card key={metric.title} className=" cursor-pointer">
            <CardHeader>
              <CardDescription className="text-[10px] uppercase">{metric.title}</CardDescription>
              <CardTitle className="text-sm font-semibold tabular-nums @[250px]/card:text-2xl">
                {metric.value}
              </CardTitle>
              <CardAction onClick={()=> router.push(`/admin/${metric.route}`)}>
                  <ExternalLink className="h-4 w-4" />
              </CardAction>
            </CardHeader>
          </Card>
        )
      })}
    </div>
  )
}
