"use client"

import { useEffect, useState } from "react"
import { DataTable } from "./components/data-table"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { getWashers } from "@/lib/features/washers/washersReducer"
import { useTopLoader } from "nextjs-toploader" 

export default function WashersPage() {

  
  // redux init
  const {washers} = useAppSelector((state) => state.washers)
  const dispatch = useAppDispatch()

  // top loader hook
  const loader = useTopLoader()

  // handler function to add new washer
  const addWasher = async ()=>{

  }

  // load data from api  
  const load = async () => {
      loader.start()
      await dispatch(getWashers())
      loader.done()
    }
  useEffect(()=>{
    load()
  },[])

  
  return (
    <div className="flex flex-col gap-4">
      <div className="@container/main px-4 lg:px-6 mt-8 lg:mt-12">
      {/* <span>{wash}</span> */}
        <DataTable 
          load={load}
          washers={washers}
        />
      </div>
    </div>
  )
}
