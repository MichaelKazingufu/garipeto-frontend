import React from 'react'
import MapComponent from '../components/map-component'

import { Button } from '@/components/ui/button'
import { ArrowUpRight } from 'lucide-react'
import GeofencingForm from '../components/geofencing-form'
import MapEditComponent from '../components/map-edit-component'

export default function page() {
  return (
    <div className='p-4'>
        <div>
            <div className="overflow-hidden rounded-2xl border border-border/80 ">
                <MapEditComponent/>
                <div className="overflow-x-auto">
                    <GeofencingForm/>
                </div>
            </div>
        </div>
    </div>
  )
}
