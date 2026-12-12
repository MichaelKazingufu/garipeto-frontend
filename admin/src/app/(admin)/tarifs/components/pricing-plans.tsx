"use client"

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import {  Check, Edit } from "lucide-react"
import { PriceType } from "@/types/apiTypes"
import { EditPricing } from "./edit-pricing"
export function PricingPlans({tier, load}: {tier: PriceType, load: ()=> void}) {
  return (
    <Card
      key={tier.id}
      className='flex flex-col pt-0'
    >
      <CardHeader className='space-y-2 pt-8 text-center'>
        <CardTitle  className='text-sm'>
          {tier.name}
        </CardTitle>
        <p className='text-muted-foreground text-[10px] text-balance'>
          Applicable à toutes marques sauf les poids lourd
        </p>
      </CardHeader>
      <CardContent className='flex flex-1 flex-col space-y-6'>
        <div className='flex items-baseline justify-center'>
          <span className='text-xl font-bold'>{tier.price}$</span>
        </div>
        <div className='space-y-2'>
          {tier.description.map(feature => (
            <div key={feature} className='flex items-center gap-2'>
              <div className='bg-muted rounded-full p-1'>
                <Check className='size-3.5' />
              </div>
              <span className='text-[10px] '>{feature}</span>
            </div>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <EditPricing load={load} data={tier} />
      </CardFooter>
    </Card>
  )
}
