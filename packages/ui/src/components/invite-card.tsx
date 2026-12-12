import * as React from "react"
import { cn } from "cn"

import { Avatar, AvatarFallback } from "@paper-ds/ui/components/avatar"
import { Badge } from "@paper-ds/ui/components/badge"
import { Button } from "@paper-ds/ui/components/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@paper-ds/ui/components/card"

export type InviteCardProps = React.ComponentProps<"div"> & {
  name: string
  email: string
  initials: string
  status?: string
  description: string
  declineLabel?: string
  inviteLabel?: string
  onDecline?: () => void
  onInvite?: () => void
}

/**
 * Custom composition from Paper InviteCard r1 (6HS-1).
 * In-flow 4px accent rail. Card py/gap overridden — spacing remapped on slots.
 */
function InviteCard({
  className,
  name,
  email,
  initials,
  status = "Pending",
  description,
  declineLabel = "Decline",
  inviteLabel = "Send invite",
  onDecline,
  onInvite,
  ...props
}: InviteCardProps) {
  return (
    <Card
      data-slot="invite-card"
      className={cn(
        "flex-row gap-0 overflow-hidden py-0 has-data-[slot=card-footer]:pb-0",
        className
      )}
      {...props}
    >
      <div
        data-slot="invite-card-accent"
        aria-hidden
        className="w-1 shrink-0 self-stretch bg-primary"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <CardHeader className="pt-4">
          <div className="flex min-w-0 items-center gap-3">
            <Avatar size="lg" className="rounded-lg after:rounded-lg">
              <AvatarFallback className="rounded-lg">{initials}</AvatarFallback>
            </Avatar>
            <div className="flex min-w-0 flex-col gap-0.5">
              <CardTitle>{name}</CardTitle>
              <CardDescription className="truncate">{email}</CardDescription>
            </div>
          </div>
          <CardAction>
            <Badge variant="outline">{status}</Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="pt-3 pb-4">
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button type="button" variant="outline" size="sm" onClick={onDecline}>
            {declineLabel}
          </Button>
          <Button type="button" size="sm" onClick={onInvite}>
            {inviteLabel}
          </Button>
        </CardFooter>
      </div>
    </Card>
  )
}

export { InviteCard }
