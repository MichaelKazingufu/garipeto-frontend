"use client"
 
import CustomAlertDialog from '@/components/custom-alert-dialog'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { useAppDispatch } from '@/lib/hooks'
import { UpdateWasherDto, WasherType } from '@/types/apiTypes'
import { playSound } from '@/utils/helpers'
import { 
    BadgeCheck, 
    CalendarDays, 
    CircleCheck, 
    CircleFadingArrowUp, 
    Mail, 
    MapPin, 
    Phone, 
    ShieldCheck, 
    User, 
    VenusAndMars } from 'lucide-react'
import { useTopLoader } from 'nextjs-toploader'
import { useState } from 'react'
import { toast } from 'sonner'

type ProfileType = {
    icon: any,
    caption: string,
    label: string
}

type PropsType = {
    washer: WasherType,
    enable: (payload: string) => void
    changeStatus: (payload: string) => void
}



export default function ProfileDetail({washer, enable, changeStatus}:PropsType) {

    // switch control state
    const [isActive, setIsActive] = useState<boolean>(washer.isActive)
    const [status, setStatus] = useState<boolean>(washer.status === 'disponible'? true : false)
    const activeTitle = washer.isActive? 'Desactiver le laveur ?' : 'Activer le laver ?'
    const statusTitle = washer.status === 'disponible'? 'Rendre indisponible ?' : 'Rendre disponible?'
    const activeText = 'Cette action rendra ce laveur non actif et ne pourra pas acceder à l\'application. êtes-vous sûr de vouloir continuer'
    const statusText = 'Cette action rendra ce laveur indisponible et il ne pourra donc pas recevoir des commandes. êtes-vous sûr de vouloir continuer'

    // swicther handler functions
    const handleActiveSwitch = async ()=>{
        enable(washer.id)
    }

    const handleStatusSwitch = ()=>{
        changeStatus(washer.id)
    }
    
    const profiles: ProfileType[] = [
        {
            icon: <User className='size-4 text-gray-500'/>,
            caption: 'Nom complet',
            label: washer.name
        },
        {
            icon:  <Phone className='size-4 text-gray-500'/>,
            caption: 'Telephone',
            label: washer.telephone
        },
        {
            icon: <Mail className='size-4 text-gray-500'/>,
            caption: 'E-mail',
            label: washer.email? washer.email : 'No email' 
        },
        {
            icon: <MapPin className='size-4 text-gray-500'/>,
            caption: 'Adresse',
            label: washer.adresse
        },
        {
            icon: <CalendarDays className='size-4 text-gray-500'/>,
            caption: 'Date d\'adhesion',
            label: washer.createdAt
        },
        {
            icon: <VenusAndMars className='size-4 text-gray-500'/>,
            caption: 'Sexe',
            label: washer.sexe === 'M'? 'Homme' : 'Femme'
        },
    ]

  return (
    <>
        <div className="border rounded-xl m-4 pt-2">
            <span className='text-[10px] font-bold ml-4'>Detail du profile</span>
            <div className='grid grid-cols-3 p-4'>
                {profiles.map(profile => (
                    <div key={profile.caption} className='flex flex-row mb-4'>
                        <div className='flex items-center mr-2'>
                            {profile.icon}
                        </div>
                        <div className='flex flex-col'>
                            <span className='text-gray-400 text-[8px]'>{profile.caption}</span>
                            <span className='text-[9px] font-bold'>{profile.label}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
        <div className="border rounded-xl m-4 pt-2">
            <span className='text-[10px] font-bold ml-4'>Droit d'accès</span>
            <div className='grid grid-cols-2 p-4'>
                <div className='flex flex-row'>
                    <div className='flex items-center mr-2'>
                        <ShieldCheck className='text-gray-500 size-5'/>
                    </div>
                    <div className='flex flex-col'>
                        <span className='text-gray-400 text-[8px]'>accès à l'application</span>
                        <span className='text-[9px] font-bold'>{washer.isActive? 'active': 'inactive'}</span>
                    </div>
                </div>
                <div>
                    
                    <CustomAlertDialog
                        trigger={
                            <Switch 
                                checked={washer.isActive}
                                className='data-[state=checked]:bg-green-500'/>
                        }
                        icon={<CircleFadingArrowUp className='size-5'/>}
                        variant='warning'
                        title={activeTitle}
                        description={activeText}
                        cancelText='Annuller'
                        actionText='Valider'
                        onAction={handleActiveSwitch}
                    />
                </div>
            </div>
            <div className='grid grid-cols-2 p-4'>
                <div className='flex flex-row mb-4'>
                    <div className='flex items-center mr-2'>
                        <BadgeCheck className='text-gray-500 size-5'/>
                    </div>
                    <div className='flex flex-col'>
                        <span className='text-gray-400 text-[8px]'>status du laveur</span>
                        <span className='text-[9px] font-bold'>{washer.status}</span>
                    </div>
                </div>
                <div>
                    <CustomAlertDialog
                        trigger={
                            <Switch 
                                checked={washer.status === 'disponible'? true : false}
                                className='data-[state=checked]:bg-green-500'/>
                        }
                        icon={<CircleFadingArrowUp className='size-5'/>}
                        variant='warning'
                        title={statusTitle}
                        description={statusText}
                        cancelText='Annuller'
                        actionText='Valider'
                        onAction={handleStatusSwitch}
                    />
                </div>
            </div>
        </div>
    </>
  )
}
