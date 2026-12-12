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
import { generateCsv, generatePdf } from "@/lib/features/orders/ordersReducer"
import { useAppDispatch } from "@/lib/hooks"
import { ExportPayloadType } from "@/types/apiTypes"
import { Download } from "lucide-react"

export function ExportWasherData() {
    const dispatch = useAppDispatch()
    const arg: {
        period: DashboardPeriodEnum;
        payload: ExportPayloadType;
    } = {
        period: DashboardPeriodEnum.DAY,
        payload: "washers"
    }

    const csv = async ()=>{
        await dispatch(generateCsv(arg))
    }
    const pdf = async ()=>{
        await dispatch(generatePdf(arg))
    }


  return (
    <DropdownMenu>
        <DropdownMenuTrigger asChild >
            <Button variant="outline"  className="cursor-pointer text-[10px]">
                <Download className="mr-2 size-4" />
                Exporter
            </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
            <DropdownMenuItem
                onClick={()=> csv()}
                className="text-[10px]">Generer un csv</DropdownMenuItem>
            <DropdownMenuItem
                onClick={()=> pdf()}
                className="text-[10px]">Generer un pdf</DropdownMenuItem>
        </DropdownMenuContent>
    </DropdownMenu>
  )
}
