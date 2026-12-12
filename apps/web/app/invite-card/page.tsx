import Link from "next/link"

import { Button } from "@paper-ds/ui/components/button"
import { InviteCard } from "@paper-ds/ui/components/invite-card"

export default function InviteCardPage() {
  return (
    <main className="flex min-h-svh flex-col gap-8 bg-background px-6 pt-16 pb-6 text-foreground">
      <div className="mx-auto flex w-full max-w-md flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-sm font-medium">InviteCard</h1>
          <p className="text-sm text-muted-foreground">
            Landed from Paper custom revision: Card + Avatar + Badge + Button,
            with a primary accent rail and muted footer band.
          </p>
        </div>
        <InviteCard
          name="Elena Reyes"
          email="elena@paper.design"
          initials="ER"
          status="Pending"
          description="Invite Elena as an editor on the Paper DS library."
        />
        <Button asChild variant="outline" size="sm" className="w-fit">
          <Link href="/">Back home</Link>
        </Button>
      </div>
    </main>
  )
}
