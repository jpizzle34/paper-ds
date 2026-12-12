import Link from "next/link"

import { Button } from "@paper-ds/ui/components/button"

import { LoginForm } from "@/components/login-form"

export default function LoginPage() {
  return (
    <div className="flex min-h-svh w-full flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
      <Button asChild variant="outline" size="sm">
        <Link href="/">Back home</Link>
      </Button>
    </div>
  )
}
