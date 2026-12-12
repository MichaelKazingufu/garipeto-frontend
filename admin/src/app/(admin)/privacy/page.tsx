"use client" 

import React, { useEffect, useState } from 'react'
import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor'
import { Editor } from '@tiptap/core'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'
import { useAppDispatch, useAppSelector } from '@/lib/hooks'
import { getPrivacy, submitPrivacy } from '@/lib/features/privacy/privacyReducer'
import { toast } from 'sonner'
export default function page() {
    const [editor, setEditor] = useState<Editor | null>(null)
    const loading = useAppSelector(state => state.privacy.loading)
    const fetching = useAppSelector(state => state.privacy.fetching)
    const privacyContent = useAppSelector(state => state.privacy.content)
    const dispatch = useAppDispatch()

    useEffect(() => {
        async function load(){
            const res = await dispatch(getPrivacy()).unwrap()
        }
        load()
    }, [])

    useEffect(() => {
        if (editor && privacyContent !== null) {
            editor.commands.setContent(privacyContent)
        }
    }, [editor, privacyContent])

    const submit = async ()=>{
        if(!editor) return

        try {
            const response = await dispatch(
                submitPrivacy({content: editor.getHTML()})
            ).unwrap()
            
            toast.success(response.message, {
                position: 'top-right',
            })
        } catch (error: unknown) {
            console.log(error)
            toast.error(
                typeof error === 'string'
                    ? error
                    : error instanceof Error
                        ? error.message
                        : 'Failed to submit privacy policy',
                {position: 'top-right'}
            )
        }
    }
  return (
    <div className="mx-auto w-full max-w-3xl">
        <div className="rounded-lg border">
            <SimpleEditor onEditorReady={setEditor} />
        </div>
        <div className="flex items-center justify-end gap-3 pt-2">
            <Button 
                disabled={loading || fetching || !editor}
                onClick={()=> submit()} 
                className=" px-4 py-2.5 text-xs text-gray-700 transition-colors bg-gray-50">
                {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}    
                Soumettre
            </Button>
        </div>
    </div>
  )
}
