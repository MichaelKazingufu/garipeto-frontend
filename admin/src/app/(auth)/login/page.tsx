
import Link from "next/link"
import { LoginForm } from "./components/login-form"
import { Logo } from "@/components/logo"

export default function Login() {
  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Link href="/" className="flex items-center gap-2 self-center">
          <div className="bg-primary text-primary-foreground flex size-9 items-center justify-center rounded-md">
            <Logo  />
          </div>
          <div className="flex-col flex">
            <span className="text-xs">Mobile Car Wash</span>
            <span className="text-[10px]">Express</span>
          </div>
        </Link>
        <LoginForm />
      </div>
    </div>
  )
}
