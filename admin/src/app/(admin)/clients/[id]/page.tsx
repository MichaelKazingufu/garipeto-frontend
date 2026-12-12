"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent  } from "@/components/ui/card"
import { ArrowUp, BarChart3, CheckCircle2, Clock, ListTodo } from "lucide-react"
import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { useTopLoader } from 'nextjs-toploader'
import { getSingleClient } from '@/lib/features/clients/clientsReducer'
import { useParams } from 'next/navigation'
import { getAvatarFallback } from "@/utils/helpers"
import ClientStasHeader from "../components/client-stats-header"
import { ClientOrderType, GetClientType } from "@/types/apiTypes"
import { SingleDataTable } from "@/app/(admin)/clients/components/single-data-table"

interface User {
  id: number
  name: string
  email: string
  avatar: string
  role: string
  plan: string
  billing: string
  status: string
  joinedDate: string
  lastLogin: string
}


export default function ClientDetail() {
        // get router params
        const params = useParams()
        const clientId = params.id as string

        const {client} = useAppSelector(state => state.clients)
        const dispatch = useAppDispatch()

        // top loader hook
        const loader = useTopLoader()

        useEffect(()=>{
            async function load(){
    
            // if not present, start loader and fetch data
            loader.start()
            await dispatch(getSingleClient(clientId))
            loader.done()
            }
            load()
        },[])
    return (
        <div>
            <div className="grid gap-4 grid-cols-2 md:grid-cols-3 p-4">
                <Card>
                    <CardContent>
                        <div className="flex items-center justify-between">
                        <div className='flex flex-row'>
                            <Avatar >
                                {client && client.photoPath && (<AvatarImage src={client.photoPath}/>)}
                                <AvatarFallback className="text-xs ">
                                    {client && getAvatarFallback(client.name)}
                                </AvatarFallback>  
                            </Avatar>  
                            <div className="ml-4 flex flex-col justify-center">
                                <div className="text-xs">{client && client.name}</div>
                                <div className="text-[10px] text-gray-500">{client && client.telephone}</div>
                                </div>               
                        </div>
                        </div>
                    </CardContent>
                </Card>
                {client && <ClientStasHeader completed={client.completed} cancelled={client.cancelled} />}
            </div>
            <div className='p-4'>
                {client && <SingleDataTable clientId={clientId} orders={client.clientOrders} />}
            </div>
        </div>
    )
}
