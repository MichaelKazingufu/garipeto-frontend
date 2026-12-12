import CustomAlertDialog from '@/components/custom-alert-dialog'
import { 
    AlertDialog, 
    AlertDialogAction, 
    AlertDialogCancel, 
    AlertDialogContent, 
    AlertDialogDescription, 
    AlertDialogFooter, 
    AlertDialogHeader, 
    AlertDialogMedia, 
    AlertDialogTitle, 
    AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { deleteWasher } from '@/lib/features/washers/washersReducer'
import { useAppDispatch } from '@/lib/hooks'
import { playSound } from '@/utils/helpers'
import { Trash2, Trash2Icon } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useTopLoader } from 'nextjs-toploader'
import React from 'react'
import { toast } from 'sonner'

type PropsType = {
    load: ()=> void
    washerId: string
}

export default function DeleteWasher({load, washerId}: PropsType) {

    const loader = useTopLoader()
    const dispatch = useAppDispatch()

    //delete washer
    const handleDelete = async ()=>{
        loader.start()
        try {
            
            const dlWasher = await dispatch(deleteWasher(washerId)).unwrap()
            loader.done()
            playSound('success')
            toast.success(dlWasher.message ,{
                position: 'top-right',
                })
            load()   
            return       
        } catch (error: any) {
            playSound('fail')
            toast.error(error ,{
                position: 'top-right',
                })
        }

    }
  return (
    <CustomAlertDialog
        trigger={
            <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 cursor-pointer"
            >
                <Trash2 className="size-4 text-red-500" />
            </Button>
        }
        icon={<Trash2 className='size-5'/>}
        variant='destructive'
        title="Supprimer Ce laveur"
        description="Cette action est irreversible et entrainera la suppression des données de ce laveur. êtes vous sûr de continuer ?"
        cancelText='Annuller'
        actionText='Supprimer'
        onAction={handleDelete}
    />

  )
}
