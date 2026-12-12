import React from 'react'
import { ArrowUp, BarChart3, CheckCircle2, Clock, ListTodo } from "lucide-react"
import { Card, CardContent } from '@/components/ui/card'

type StatsType = {
    status: string
    count: string
    icon: any,
    color: string
    iconColor: string
}

type PropsType = {
    total: string
    completed: string
    pending: string
    cancelled: string
}

export default function StatsHeader({data}: {data: PropsType}) {

    const stats: StatsType[]  = [
      {
        status: 'Total',
        count: data?.total,
        icon: <ListTodo className="size-3 text-indigo-900" />,
        color: 'bg-indigo-300',
        iconColor: 'text-green-500'
      },
      {
        status: 'Completed',
        count: data?.completed,
        icon: <CheckCircle2 className="size-3 text-green-900" />,
        color: 'bg-green-200',
        iconColor: 'text-green-500'
      },
      {
        status: 'In Progress',
        count: data?.pending,
        icon: <Clock className="size-3  text-yellow-700" />,
        color: 'bg-yellow-200',
        iconColor: 'text-yellow-500'
      },
      {
        status: 'Cancelled',
        count: data?.cancelled,
        icon: <BarChart3 className="size-3 text-red-800" />,
        color: 'bg-red-200',
        iconColor: 'text-red-500'
      },

    ]

  return (
    <>
        {
            stats.map(stat => (
                <Card key={stat.status}>
                    <CardContent>
                    <div className="flex items-center justify-between">
                        <div>
                        <p className="text-muted-foreground text-[10px] font-medium">{stat.status}</p>
                        <div className="mt-1 flex items-center gap-2">
                            {/* <span className="text-sm font-bold">{stat.count}</span> */}
                            <span className={`flex items-center gap-2 text-[10px] ${stat.iconColor}`}>
                            <ArrowUp className={`${stat.iconColor} size-3.5`} />
                                {stat.count} 
                            </span>
                            <span className='text-[10px] '>
                                Commandes
                            </span>
                        </div>
                        </div>
                        <div className={`${stat.color} rounded-lg p-3`}>
                            {stat.icon}
                        </div>
                    </div>
                    </CardContent>
                </Card>
            ))
        }
    </>
  )
}
