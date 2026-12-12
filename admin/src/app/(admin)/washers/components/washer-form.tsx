"use client"

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"


import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "@/components/ui/input"
import { UpdateWasherDto, WasherType } from "@/types/apiTypes"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { cleanData } from "@/utils/helpers"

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
  adresse: z.string(),
  sexe: z.string()
})

type UserFormValues = z.infer<typeof userFormSchema>

type PropsType = {
    washer: WasherType
    updateWasher: (payload: UpdateWasherDto) => void
    loading: boolean 
}

export default function WasherForm({washer,loading, updateWasher}:PropsType) {

  
  const form = useForm<UserFormValues>({
      resolver: zodResolver(userFormSchema),
      defaultValues: {
        name: washer.name,
        email: washer.email? washer.email : "",
        telephone: washer.telephone,
        adresse: washer.adresse,
        sexe: washer.sexe,
      },
    })

  const onSubmit = async (data: UserFormValues) =>{

    // first clean the data and remove those with empty values
    const dataClean = cleanData(data)

    //send cleaned data for update
    updateWasher(dataClean)
  }  



  return (
    <div className="border rounded-xl m-6 pt-4 p-6">
      <span className='text-[10px] font-bold'>Modifier vos informations</span>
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
                    <Input className="!text-[10px] placeholder:text-[10px] " placeholder="John doe" {...field} />
                  </FormControl>
                  <FormMessage />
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
                    <Input className="!text-[10px] placeholder:text-[10px]" placeholder="+243 983727872" {...field} />
                  </FormControl>
                  <FormMessage />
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
                    <Input className="!text-[10px] placeholder:text-[10px]" placeholder="Johndoe@outlook.com" {...field} />
                  </FormControl>
                  <FormMessage />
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
                    <Input className="!text-[10px] placeholder:text-[10px]" placeholder="234 rue de marseille" {...field} />
                  </FormControl>
                  <FormMessage />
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
                      <FormControl className="text-[10px]">
                        <SelectTrigger className="cursor-pointer w-full">
                          <SelectValue placeholder="homme ou femme ?"/>
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem className="text-[10px] " value="M">Homme</SelectItem>
                        <SelectItem className="text-[10px] " value="F">Femme</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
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
    </div>
  )
}
