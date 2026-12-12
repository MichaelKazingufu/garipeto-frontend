import React from 'react'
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
import { Ban} from 'lucide-react'

interface Props {
    trigger: React.ReactNode
    id: string
    orderId: string
    onAction: (id: string) => void 
}

export default function CancelDialog({
    trigger, 
    id,
    orderId, 
    onAction 
    }: Props) {

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <div>
                    {trigger}
                </div>
            </AlertDialogTrigger>
            <AlertDialogContent size='sm'>
                <AlertDialogHeader>
                    <AlertDialogMedia className='h-12 w-12 bg-destructive/10 text-destructive dark:bg-destructive/20 dark:text-destructive'>
                        <Ban/>
                    </AlertDialogMedia>
                    <AlertDialogTitle className='text-[10px] font-bold '>
                        Annuler la commande #{orderId}
                    </AlertDialogTitle>
                    <AlertDialogDescription className='text-[10px]'>
                        Cette action implique l'annulation de cette commande. 
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel variant='ghost' className='text-[10px]'>Retour</AlertDialogCancel>
                    <AlertDialogAction variant="destructive" className='text-[10px]' onClick={() => onAction(id)}>Valider</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
