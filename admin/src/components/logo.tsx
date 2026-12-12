import Image from "next/image"
import * as React from "react"
import LogoImage from '@/assets/logo.png'

interface LogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number
}

export function Logo({ size = 30, className, ...props }: LogoProps) {
  return (
    <Image src={LogoImage} alt="Logo Mobile Car Wash" className="h-10 w-10 p-0"/>
    
  )
}
