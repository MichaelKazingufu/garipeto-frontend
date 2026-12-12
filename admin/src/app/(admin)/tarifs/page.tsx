"use client"

import { PricingPlans } from '@/app/(admin)/tarifs/components/pricing-plans'
import { getPricing } from '@/lib/features/pricing/pricingReducer'
import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { PriceType } from '@/types/apiTypes'
import { useTopLoader } from 'nextjs-toploader'
import { useEffect, useState } from 'react'
import { EditPricing } from './components/edit-pricing'

export default function page() {

    const [pricings, setPricings] = useState<PriceType[]>()
    const dispatch = useAppDispatch()

     // top loader hook
    const loader = useTopLoader()

    const load = async ()=>{    
          // if not present, start loader and fetch data
          loader.start()
        const data = await dispatch(getPricing()).unwrap()
        setPricings(data)
        loader.done()
    }

    
    useEffect(()=>{
        load()
      },[])
  return (
    <div className="px-4 lg:px-6">
        {/* Pricing Cards */}
        <section className='pb-12' id='pricing'>
            <div className='grid gap-4 lg:grid-cols-4'>
                {pricings && pricings.map(pricing => <PricingPlans load={load} key={pricing.name} tier={pricing} />)}
            </div>
        </section>
    </div>
  )
}
