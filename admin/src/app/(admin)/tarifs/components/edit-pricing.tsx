"use client"

import { useEffect, useState } from "react"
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
import { Edit, Loader2, Plus } from "lucide-react"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { AddWasherDto, PriceType } from "@/types/apiTypes"
import { useAppDispatch, useAppSelector } from "@/lib/hooks"
import { addNewWasher } from "@/lib/features/washers/washersReducer"
import { cleanData, playSound } from "@/utils/helpers"
import { toast } from "sonner"
import { Textarea } from "@/components/ui/textarea"
import { editPricing } from "@/lib/features/pricing/pricingReducer"


const userFormSchema = z.object({
  name: z.string().nonempty(),
  price: z.number(),
  description: z.string().nonempty()
})

type FormValues = z.infer<typeof userFormSchema>

export function EditPricing({load, data}:{load: ()=> void, data: PriceType}) {

  const selectedValue = {
    name: data.name,
    price: data.price,
    description: data.description.toString()
  }

  

  // dialog state
  const [open, setOpen] = useState(false)

  // init redux
  const {loading } = useAppSelector(state => state.washers)
  const dispatch = useAppDispatch()
  
  //initial state for the form
  const form = useForm<FormValues>({
    resolver: zodResolver(userFormSchema),
    defaultValues: {
      name: data.name,
      price: data.price,
      description: data.description.toString()
    },
  })

  useEffect(()=>{
    if(data){
      form.reset({
        name: data.name,
        price: data.price,
        description: data.description.toString()
      })
    }
  },[form,data])

  async function onSubmit(formValue: FormValues) {
    console.log(typeof formValue.price)

    // clean data and remove empty data
    const cleanedData = cleanData(formValue)

    try {
      
      // send data to redux thunk for api call
      const editedService = await dispatch(editPricing({
        id: data.id,
        dto: cleanedData
      })).unwrap()
  
      //check if it worked
      if(editedService.success){
        form.reset(selectedValue)
        load()
        setOpen(false)
        playSound('success')
        toast.success(editedService.message ,{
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
        <Button
          className='w-full cursor-pointer text-[10px] '
          size='sm'
        >
          <Edit/>
          Modifier
        </Button>
      </DialogTrigger>
      <DialogContent key={data.id} className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xs">Modifier le tarif</DialogTitle>
          <DialogDescription className="text-[10px] ">
            Modification du tarif pour un evolution instantanée 
          </DialogDescription>
        </DialogHeader>
        <Form {...form} >
          <form onSubmit={form.handleSubmit(onSubmit)}  className="space-y-4 mt-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] ">Titre du tarif</FormLabel>
                    <FormControl>
                      <Input className="!text-[10px] placeholder:text-[8px] " {...field} />
                    </FormControl>
                    <FormMessage className="text-[8px] "/>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] ">Prix du tarif</FormLabel>
                    <FormControl>
                      <Input 
                        type="number" 
                        className="!text-[10px] placeholder:text-[8px]" 
                        {...field}
                        value={field.value}
                        onChange={(e)=>field.onChange(Number(e.target.value))}
                         />
                    </FormControl>
                    <FormMessage className="text-[8px] "/>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-[10px] ">Description du tarif</FormLabel>
                    <FormControl>
                      <Textarea className="!text-[10px] placeholder:text-[8px]"  {...field}/>
                    </FormControl>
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
