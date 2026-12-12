"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import {
  Check,
  ChevronsUpDown,
  Loader2,
  MapPinned,
  Save,
} from "lucide-react"
import { useMemo, useState } from "react"
import { ControllerRenderProps, useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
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
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
    } from "@/components/ui/select"

import { Input } from "@/components/ui/input"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"
import { useEffect } from "react"
import { StringFormatParams } from "zod/v4/core"
const cityDatabase = {
  "United States": {
    "California": ["Los Angeles", "San Francisco", "San Diego"],
    "Texas": ["Houston", "Austin", "Dallas"],
    "New York": ["New York City", "Buffalo", "Albany"],
  },
  Canada: {
    Ontario: ["Toronto", "Ottawa", "Hamilton"],
    Quebec: ["Montreal", "Quebec City", "Gatineau"],
    Alberta: ["Calgary", "Edmonton", "Lethbridge"],
  },
  France: {
    "Île-de-France": ["Paris", "Versailles", "Saint-Denis"],
    "Provence-Alpes-Côte d'Azur": ["Marseille", "Nice", "Aix-en-Provence"],
    "Auvergne-Rhône-Alpes": ["Lyon", "Grenoble", "Saint-Étienne"],
  },
  Germany: {
    Bavaria: ["Munich", "Nuremberg", "Augsburg"],
    Berlin: ["Berlin"],
    Hamburg: ["Hamburg"],
  },
  Brazil: {
    "São Paulo": ["São Paulo", "Campinas", "Santos"],
    Rio: ["Rio de Janeiro", "Niterói", "Petrópolis"],
    "Minas Gerais": ["Belo Horizonte", "Uberlândia", "Juiz de Fora"],
  },
  Nigeria: {
    Lagos: ["Lagos", "Ikeja", "Surulere"],
    Kano: ["Kano", "Kura", "Wudil"],
    Abuja: ["Abuja", "Gwagwalada", "Kuje"],
  },
  "United Kingdom": {
    England: ["London", "Manchester", "Birmingham"],
    Scotland: ["Edinburgh", "Glasgow", "Aberdeen"],
    Wales: ["Cardiff", "Swansea", "Newport"],
  },
} as const

const countryOptions = Object.keys(cityDatabase).map((country) => ({
  value: country,
  label: country,
}))

type GeofencingFormValues = {
  name: string
  code: string
  city: string
}

const geofencingSchema = z.object({
  name: z.string().min(2, { message: "Zone name is required." }),
  code: z.string().min(1, { message: "Country is required." }),
  city: z.string().min(2, { message: "City is required." }),
})

const defaultValues: GeofencingFormValues = {
  name: "",
  code: "",
  city: "",
}

export default function GeofencingForm() {
    const [loading, setLoading] = useState(false)
    const [cities, setCities] = useState<{name: string}[]>([])

    const form = useForm<GeofencingFormValues>({
        resolver: zodResolver(geofencingSchema),
        defaultValues,
    })

    const countries = [
        { value: "CD", label: "République Democratique du Congo"},
        { value: "CG", label: "République Populaire du Congo"},
    ]

    const handleCountryChange = async(value: string)=>{
        try {
            const response = await fetch(`https://countries.dev/cities?country=${value}`)
            const data = await response.json()
            setCities(data)
        } catch (error) {
            console.log(error)
        }
    }

    const onSubmit = (data: GeofencingFormValues) => {

        console.log("Saved zoning area:", {...data, country: countries.find(country => country.value === data.code)?.label })
    }

  return (
    <Card className="overflow-hidden border-border/80 bg-card/90 shadow-sm">
      <CardHeader className="border-b border-border/80 bg-muted/20 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
            <MapPinned className="h-5 w-5" />
          </div>
          <div>
            <CardTitle className="text-xs font-semibold">Configurez une zone</CardTitle>
            <CardDescription className="text-[10px] text-muted-foreground">
                Ajouter une zone en selectionnant le pays et la ville ainsi que les limites.
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-[10px] font-medium">Nom de la zone</FormLabel>
                  <FormControl>
                    <Input 
                        className="!text-[10px] placeholder:text-[10px] "
                        placeholder="Downtown Zone" 
                        {...field} />
                  </FormControl>
                  <FormMessage className="text-[10px]"/>
                </FormItem>
              )}
            />

            <div className="grid gap-5 md:grid-cols-2">
                <FormField
                    control={form.control}
                    name="code"
                    render={({ field }) => (
                    <FormItem className="flex flex-col">
                        <FormLabel className="text-[10px] font-medium">Pays</FormLabel>
                        <FormControl>
                            <Select 
                                onValueChange={(value)=>{
                                    field.onChange(value)
                                    handleCountryChange(value)
                                }} 
                                value={field.value} 
                                defaultValue={countries[0].value}>
                                <SelectTrigger className="w-full">
                                    <SelectValue/>
                                </SelectTrigger>
                                <SelectContent>
                                <SelectGroup>
                                    {countries.map((country) => (
                                        <SelectItem key={country.value} value={country.value}>
                                            <span className="flex items-center gap-2">
                                                <span className="text-[10px]">{country.value}</span>
                                                <span className="text-[10px]">{country.label}</span>
                                            </span>
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                                </SelectContent>
                            </Select>
                        </FormControl>
                        <FormMessage className="text-[10px]"/>
                    </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                    <FormItem className="flex flex-col">
                        <FormLabel className="text-[10px] font-medium">Ville</FormLabel>
                        <FormControl>
                            <Select onValueChange={field.onChange} value={field.value} defaultValue={countries[0].value}>
                                <SelectTrigger className="w-full text-[10px]">
                                    <SelectValue/>
                                </SelectTrigger>
                                <SelectContent>
                                <SelectGroup>
                                    {cities.map((item) => (
                                        <SelectItem key={item.name} value={item.name} className="text-[10px] ">
                                            {item.name}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                                </SelectContent>
                            </Select>
                        </FormControl>
                        <FormMessage className="text-[10px]"/>
                    </FormItem>
                    )}
                />
            </div>

            <div className="flex justify-end pt-2">
                <Button type="submit" className="cursor-pointer text-[10px]" disabled={loading}>
                    {loading &&(
                        <Loader2 className="mr-2 h-4 w-4 animate-spin"/>
                    )}
                    Sauvergarder
                </Button> 
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  )
}

