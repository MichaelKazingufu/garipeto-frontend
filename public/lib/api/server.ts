import { notFound } from "next/navigation"

const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL

export const getPrivacyPolicy = async ()=>{
    try {
        const response = await fetch(`${API_URL}/privacy`)
        console.log("Privacy Policy Response:", response)

        // if(!response.ok){
        //     notFound()
        // }

        return await response.json()
    } catch (error) {
        notFound()
    }
} 