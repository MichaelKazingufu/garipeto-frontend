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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Loader2, Plus } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { AddWasherDto } from "@/types/apiTypes"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { addNewWasher } from "@/lib/features/washers/washersReducer"
import { cleanData, playSound } from "@/utils/helpers"
import { toast } from "sonner"

const userFormSchema = z.object({
  name: z.string().min(4, {
    message: "Name must be at least 4 characters.",
  }),
  email: z.union([
    z.email(),
    z.literal("")
  ]),
  telephone: z.string().min(9, {
    message: "Phone must be at least 9 characters.",
  }),
  adresse: z.string().nonempty(),
  sexe: z.string().nonempty()
})

type FormValues = z.infer<typeof userFormSchema>

export function AddWasher({load}:{load: ()=> void}) {
  // dialog state
  const [open, setOpen] = useState(false)

  // init redux
  const {loading } = useAppSelector(state => state.washers)
  const dispatch = useAppDispatch()
  
  //initial state for the form
  const form = useForm<FormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: {
      name: "",
      email: "",
      telephone: "",
      adresse: "",
      sexe: "",
    },
  })

  async function onSubmit(data: FormValues) {

    // clean data and remove empty data
    const cleanedData = cleanData(data)

    try {
      
      // send data to redux thunk for api call
      const newWasher = await dispatch(addNewWasher(cleanedData)).unwrap()
  
      //check if it worked
      if(newWasher.success){
        load()
        form.reset()
        setOpen(false)
        playSound('success')
        toast.success(newWasher.message ,{
            position: 'top-right',
            })
        return    
      }
    } catch (error: any) {
      
      playSound('fail')
      toast.error(error ,{
          position: 'top-right',
          })
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="cursor-pointer text-[10px]">
          <Plus className="mr-2 h-2 w-2" />
          Ajouter Laveur
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="text-xs">Ajouter un nouveau laveur</DialogTitle>
          <DialogDescription className="text-[10px] ">
            creation d'un compte laveur avec tous les autorisations.
          </DialogDescription>
        </DialogHeader>
        <Form {...form} >
          <form onSubmit={form.handleSubmit(onSubmit)}  className="space-y-4 mt-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] ">Nom complet</FormLabel>
                    <FormControl>
                      <Input className="!text-[10px] placeholder:text-[8px] " placeholder="John doe" {...field} />
                    </FormControl>
                    <FormMessage className="text-[8px] "/>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="telephone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] ">Telephone</FormLabel>
                    <FormControl>
                      <Input className="!text-[10px] placeholder:text-[8px]" placeholder="+243 983727872" {...field} />
                    </FormControl>
                    <FormMessage className="text-[8px] "/>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] ">Email</FormLabel>
                    <FormControl>
                      <Input className="!text-[10px] placeholder:text-[8px]" placeholder="Johndoe@outlook.com" {...field} />
                    </FormControl>
                    <FormMessage className="text-[8px] "/>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="adresse"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] ">Adresse</FormLabel>
                    <FormControl>
                      <Input className="!text-[10px] placeholder:text-[8px]" placeholder="234 rue de marseille" {...field} />
                    </FormControl>
                    <FormMessage className="text-[8px] "/>
                  </FormItem>
                )}
              />
              </div>
              <FormField
                  control={form.control}
                  name="sexe"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-[10px] ">Sexe</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}>
                        <FormControl className="text-[8px]">
                          <SelectTrigger className="cursor-pointer w-full">
                            <SelectValue placeholder="homme ou femme ?"/>
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem className="text-[10px] " value="M">Homme</SelectItem>
                          <SelectItem className="text-[10px] " value="F">Femme</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage className="text-[8px] "/>
                    </FormItem>
                  )}
                />

              <Button type="submit" className="cursor-pointer text-[10px]" disabled={loading}>
                {loading &&(
                  <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                )}
                Sauvergarder
              </Button> 
            
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
