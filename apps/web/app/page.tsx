import Link from "next/link"

import { Button } from "@paper-ds/ui/components/button"

export default function Page() {
  return (
    <div className="flex min-h-svh px-6 pt-16 pb-6">
      <div className="mx-auto flex w-full max-w-2xl min-w-0 flex-col gap-4 text-sm leading-loose">
        <div>
          <h1 className="font-medium">Paper DS</h1>
          <p>
            Radix components live in @paper-ds/ui. Open blocks for Paper subjects
            and app routes, or the gallery for primitive specimens.
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            <Button asChild>
              <Link href="/blocks">Paper subjects</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/dashboard">Dashboard</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/login-03">Login 03</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/invite-card">InviteCard</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/gallery">Gallery</Link>
            </Button>
          </div>
        </div>
        <div className="text-muted-foreground font-mono text-xs">
          (Press <kbd>d</kbd> to toggle dark mode)
        </div>
      </div>
    </div>
  )
}
