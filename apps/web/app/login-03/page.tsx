import Link from "next/link"

import { Button } from "@paper-ds/ui/components/button"

import { Login03Brand, Login03Form } from "@/components/login-03-form"

export default function Login03Page() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <Login03Brand />
        <Login03Form />
      </div>
      <Button asChild variant="outline" size="sm">
        <Link href="/">Back home</Link>
      </Button>
    </div>
  )
}
