"use client"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { DashboardPeriodEnum } from "@/enums"
import { Download } from "lucide-react"

export function ExportCsvButton({action}:{action:(filter: DashboardPeriodEnum)=> void}) {
  return (
    <DropdownMenu>
        <DropdownMenuTrigger asChild >
            <Button  className="cursor-pointer text-[10px]">
                <Download className="mr-2 size-4" />
                Generer un rapport en Csv
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuItem
                onClick={()=> action(DashboardPeriodEnum.DAY)}
                className="text-[10px]">Journalier</DropdownMenuItem>
            <DropdownMenuItem
                onClick={()=> action(DashboardPeriodEnum.WEEK)}
                className="text-[10px]">Hebdomadaire</DropdownMenuItem>
            <DropdownMenuItem
                onClick={()=> action(DashboardPeriodEnum.MONTH)}
                className="text-[10px]">Mensuel</DropdownMenuItem>
            <DropdownMenuItem
                onClick={()=> action(DashboardPeriodEnum.TRIMESTER)}
                className="text-[10px]">Trimestriel</DropdownMenuItem>    
        </DropdownMenuContent>
    </DropdownMenu>
  )
}
