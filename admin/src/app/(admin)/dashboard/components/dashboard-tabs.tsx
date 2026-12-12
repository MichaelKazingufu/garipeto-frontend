import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DashboardPeriodEnum } from '@/enums/dashboard-period.enum'
import React from 'react'

export default function DasboardTabs({getData}:{getData: (period: DashboardPeriodEnum)=>void}) {
  return (
    <Tabs defaultValue="day">
        <TabsList className='p-1'>
            <TabsTrigger value="day" onClick={() => getData(DashboardPeriodEnum.DAY  )} className='text-[10px]'>
                Journalière
            </TabsTrigger>
            <TabsTrigger value="week" onClick={() => getData(DashboardPeriodEnum.WEEK)} className='text-[10px]'>
                Hebdomadaire
            </TabsTrigger>
            <TabsTrigger value="month" onClick={() => getData(DashboardPeriodEnum.MONTH)} className='text-[10px]'>
                Mensuel
            </TabsTrigger>
        </TabsList>
    </Tabs>
  )
}
