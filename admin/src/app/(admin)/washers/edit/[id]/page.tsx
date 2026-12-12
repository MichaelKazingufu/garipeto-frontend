"use client"

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import React, { useEffect, useState } from 'react'
import avatar from '@/assets/avatar.jpg'
import { ArrowLeft, Calendar, Calendar1, CalendarCog, CalendarDays, CheckCircle2, Info, Pencil, Trash2 } from 'lucide-react'
import { CalendarDay } from 'react-day-picker'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import ProfileDetail from '../../components/profile-detail'
import WasherForm from '../../components/washer-form'
import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { useParams, useRouter } from 'next/navigation'
import { UpdateWasherDto, WasherType } from '@/types/apiTypes'
import { changeWasherStatus, deleteWasher, editWasher, enableWasher, getSingleWasher } from '@/lib/features/washers/washersReducer'
import { useTopLoader } from 'nextjs-toploader'
import { toast } from 'sonner'
import { getAvatarFallback, playSound } from '@/utils/helpers'
import CustomAlertDialog from '@/components/custom-alert-dialog'

export default function page() {

    // init topLoader
    const loader = useTopLoader()

    // init router
    const router = useRouter()

    // washer state
    const [washer, setWasher]=useState<WasherType | null>(null)

    const {loading} = useAppSelector(state => state.washers)

    // get router params
    const params = useParams()
    const washerId = params.id as string

    // init redux store
    const dispatch = useAppDispatch()

    const [edit, setEdit] = useState<boolean>(false)

    // enable washer active
    const toggleActive = async (payload: string)=>{
        try {
            loader.start()

            const response = await dispatch(enableWasher(payload)).unwrap()

            await load()

            loader.done()

            playSound('success')

            toast.success(response.message ,{
                position: 'top-right',
            })
            
        } catch (error: any) {

            playSound('fail')
            toast.error(error ,{
                position: 'top-right',
                })
            loader.done()  
        }
    }

    // toggle washer status
    const toggleStatus = async (payload: string)=>{
        try {
            loader.start()

            const response = await dispatch(changeWasherStatus(payload)).unwrap()

            await load()

            loader.done()

            playSound('success')

            toast.success(response.message ,{
                position: 'top-right',
            })
            
        } catch (error: any) {
            
            playSound('fail')
            toast.error(error ,{
                position: 'top-right',
                })
            loader.done()  
        }
    }

    // update washer
    const updateWasher = async (payload: UpdateWasherDto)=>{

        loader.start()

        try {
            
            const newWasher = await dispatch(editWasher({
                id: washerId,
                dto: payload
            })).unwrap()
    
            await load()
    
            loader.done()
    
            setEdit(false)
    
            playSound('success')
            toast.success(newWasher.message ,{
                position: 'top-right',
                })

        } catch (error: any) {
            playSound('fail')
            toast.error(error ,{
                position: 'top-right',
                })
            loader.done()    
        }


    }

    //delete washer
    const handleDelete = async ()=>{
        loader.start()
        const dlWasher = await dispatch(deleteWasher(washerId)).unwrap()
        loader.done()
        playSound('success')
        toast.success(dlWasher.message ,{
            position: 'top-right',
            })

        return router.push('/admin/washers')    
    }

    // load data from api
    const load = async () => {

        const fetchedwasher = await dispatch(getSingleWasher(washerId)).unwrap()

        setWasher(fetchedwasher)
    }

    useEffect(()=>{

        if(washer) return

        load()
    },[])


  return (
    <div className='mx-4 pb-4 border rounded-xl'>
        <div className='w-full h-25 bg-indigo-300 rounded-t-xl bg-gradient-to-r from-indigo-200 to-purple-600'></div>
        <div className='absolute top-36 ml-6'>
            <Avatar className="w-20 h-20 border-white border-3">
                {washer && washer.photoPath && (<AvatarImage src={washer.photoPath}/>)}
                <AvatarFallback>
                    {washer && getAvatarFallback(washer?.name)}
                </AvatarFallback>  
            </Avatar> 
        </div>

        <div className='flex justify-end p-4'>
            <Button variant='outline' className="text-[10px]" onClick={()=> setEdit(!edit)}>
                {edit? (<Info className="mr-1 size-3"/> ): (<Pencil className="mr-1 size-3" />)}
                {edit? 'voir details' : 'Editer'}
            </Button>
        </div>
        <div className='ml-4 text-md'>
            <span className='mt-20 text-sm font-bold'>{washer?.name}</span>
            <Badge className='ml-3 rounded-xl text-green-600 bg-green-100 dark:text-green-400 dark:bg-green-900/20  text-[8px]'>
                <CheckCircle2 className="size-3 text-green-900" />
                Verified Profile
            </Badge>
            <div className='flex flex-row mt-2'>
                <CalendarDays size={12}/>
                <span className='text-[10px] ml-2'>Modifie le : {washer?.updatedAt}</span>
            </div>
        </div>
        {edit? (
            <>
                {washer && (

                    <WasherForm washer={washer} loading={loading} updateWasher={updateWasher}/>
                )}
            </>
        ):(
            <>
                {washer && (

                    <ProfileDetail enable={toggleActive} changeStatus={toggleStatus} washer={washer } />
                
                )}
            </>

        )}
    </div>
  )
}
