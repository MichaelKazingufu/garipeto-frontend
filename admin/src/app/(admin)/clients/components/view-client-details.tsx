"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Eye, Plus } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import avatar from '@/assets/avatar.jpg'
import { ClientDataTable } from "@/types/apiTypes"

export function ViewClientDetails({client}:{client: ClientDataTable}) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8 cursor-pointer">
          <Eye className="size-4" />
          <span className="sr-only">View user</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xs">
        <DialogHeader>
          <DialogTitle className="text-xs">Client details</DialogTitle>
          <DialogDescription className="text-[10px]">
            Visualiser les informations de votre clients
          </DialogDescription>
          <div className="flex flex-col items-center justify-center">
            <Avatar className="w-20 h-20 mt-4">
                <AvatarImage 
                className="grayscale"
                src={avatar.src}/>
                <AvatarFallback>MK</AvatarFallback>  
            </Avatar>
            <div className="flex flex-col items-center mt-4">
                <div className="text-xs">{client.name}</div>
                <div className="text-[10px]">{client.telephone}</div>
            </div>
            <div>

            </div>
          </div>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  )
}
