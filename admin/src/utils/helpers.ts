import { UpdateWasherDto } from "@/types/apiTypes"

// transform the name to avatar fallback
export function getAvatarFallback(name: string){
    if(!name) return "?"

    const parts = name.trim().split(" ").filter(Boolean)

    if(parts.length === 1){
        return parts[0].charAt(0).toUpperCase()
    }

    return (
        parts[0].charAt(0) + 
        parts[1].charAt(0)
    ).toUpperCase()
}

// play success sound
export function playSound(payload: 'success' | 'fail' | 'notification'){
    if (payload === 'success') {
        const audio = new Audio("/sounds/success.wav")
        audio.play()
    }
    if (payload === 'fail') {
        const audio = new Audio("/sounds/fail.wav")
        audio.play()
    }
    if (payload === 'notification') {
        const audio = new Audio("/sounds/notification.wav")
        audio.play()
    }
}

// remove empty entries in data object before api call
export function cleanData(data: any){
    const result: any = {}

    for(const key in data){
        if(data[key] !== "" && data[key] != null){
            result[key] = data[key]
        }
    }

    return result
}

// format date from ISO to more readable date
export function dateFormater(date: string | Date){
    return new Intl.DateTimeFormat("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    }).format(new Date(date))
}