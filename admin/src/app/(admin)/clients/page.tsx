"use client"

import { useEffect, useState } from "react"
import { StatCards } from "./components/stat-cards"
import { DataTable } from "./components/data-table"

import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { getClients } from "@/lib/features/clients/clientsReducer"
import { useTopLoader } from "nextjs-toploader"


export default function UsersPage() {

  // init redux
  const{clients} = useAppSelector((state)=> state.clients)
  const dispatch = useAppDispatch()

  // top loader hook
  const loader = useTopLoader()

  useEffect(()=>{
    async function load(){
       // if data already present in redux state don't call api again
      if(clients?.length) return

      // if not present, start loader and fetch data
      loader.start()
      await dispatch(getClients())
      loader.done()
    }
    load()
  },[])

  return (
    <div className="flex flex-col gap-4">
      <div className="@container/main px-4 lg:px-6 mt-8 lg:mt-12">
        <DataTable 
          clients={clients}
        />
      </div>
    </div>
  )
}
