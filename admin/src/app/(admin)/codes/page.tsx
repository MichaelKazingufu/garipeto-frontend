"use client"

import { useEffect, useState } from "react"
import { StatCards } from "./components/stat-cards"
import { DataTable } from "./components/data-table"

import initialUsersData from "./data.json"
import { ClientOtpType } from "@/types/apiTypes"
import { useAppDispatch } from "@/lib/hooks"
import { getOtp } from "@/lib/features/clients/clientsReducer"
import { useTopLoader } from "nextjs-toploader"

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

interface UserFormValues {
  name: string
  email: string
  role: string
  plan: string
  billing: string
  status: string
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>(initialUsersData)
  const [clients, setClients] = useState<ClientOtpType[]>([])
  const dispatch = useAppDispatch()
  const loader = useTopLoader()
  const load = async ()=>{
    loader.start()
    const res = await dispatch(getOtp()).unwrap()
    loader.done()
    setClients(res)
  }

  useEffect(()=>{
    load()
  },[])


  return (
    <div className="flex flex-col gap-4">
      <div className="@container/main px-4 lg:px-6 mt-8 lg:mt-12">
        <DataTable
          clients={clients} 
          load={load}
        />
      </div>
    </div>
  )
}
