import Link from "next/link"

import { Button } from "@paper-ds/ui/components/button"

const paperFile =
  "https://app.paper.design/file/01M928JBPQQ80D10PRN3PRFE4C"

type Subject = {
  name: string
  kind: "block" | "component"
  paperPage: string
  route?: string
  status: "implemented" | "paper-only"
  notes?: string
}

const subjects: Subject[] = [
  {
    name: "login-01",
    kind: "block",
    paperPage: "p-20-1",
    route: "/login",
    status: "implemented",
  },
  {
    name: "login-03",
    kind: "block",
    paperPage: "p-21-1",
    route: "/login-03",
    status: "implemented",
  },
  {
    name: "signup-01",
    kind: "block",
    paperPage: "p-23-1",
    status: "paper-only",
  },
  {
    name: "signup-03",
    kind: "block",
    paperPage: "p-24-1",
    status: "paper-only",
  },
  {
    name: "signup-05",
    kind: "block",
    paperPage: "p-25-1",
    status: "paper-only",
  },
  {
    name: "dashboard-01",
    kind: "block",
    paperPage: "p-26-1",
    route: "/dashboard",
    status: "implemented",
    notes: "Registry land; Paper is simplified specimen",
  },
  {
    name: "sidebar-01",
    kind: "block",
    paperPage: "p-27-1",
    status: "paper-only",
  },
  {
    name: "sidebar-02",
    kind: "block",
    paperPage: "p-28-1",
    status: "paper-only",
  },
  {
    name: "sidebar-07",
    kind: "block",
    paperPage: "p-22-1",
    status: "paper-only",
  },
  {
    name: "sidebar-08",
    kind: "block",
    paperPage: "p-29-1",
    status: "paper-only",
  },
  {
    name: "InviteCard",
    kind: "component",
    paperPage: "p-2A-1",
    route: "/invite-card",
    status: "implemented",
    notes: "Paper→code custom composition",
  },
]

export default function BlocksIndexPage() {
  return (
    <main className="min-h-svh bg-background px-6 pt-16 pb-6 text-foreground">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-8">
        <div className="flex flex-col gap-2">
          <h1 className="text-sm font-medium">Paper subjects</h1>
          <p className="text-sm text-muted-foreground">
            Blocks and custom components in the Paper DS file, with app routes
            when landed.
          </p>
          <div className="flex flex-wrap gap-2">
            <Button asChild size="sm" variant="outline">
              <a href={paperFile} target="_blank" rel="noreferrer">
                Open Paper file
              </a>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href="/gallery">Component gallery</Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link href="/">Home</Link>
            </Button>
          </div>
        </div>

        <ul className="flex flex-col gap-3">
          {subjects.map((s) => (
            <li
              key={s.name}
              className="flex flex-col gap-2 rounded-xl ring-1 ring-foreground/10 p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <span className="text-sm font-medium">{s.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {s.kind}
                    {s.notes ? ` · ${s.notes}` : null}
                  </span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {s.status === "implemented" ? "implemented" : "paper only"}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild size="xs" variant="outline">
                  <a
                    href={`${paperFile}/${s.paperPage}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Paper
                  </a>
                </Button>
                {s.route ? (
                  <Button asChild size="xs">
                    <Link href={s.route}>App</Link>
                  </Button>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
