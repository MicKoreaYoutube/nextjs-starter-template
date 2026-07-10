import Link from "next/link"

import { ArrowRight } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <main className="relative flex min-h-screen items-center justify-center px-6">
      <section className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <Badge variant="secondary">
          Next.js 15 · shadcn/ui · TypeScript
        </Badge>

        <h1 className="mt-6 text-balance text-5xl font-bold tracking-tight md:text-7xl">
          Build modern web apps
          <br />
          without the boilerplate.
        </h1>

        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
          A clean starter template built with Next.js, shadcn/ui, Tailwind CSS,
          and modern development best practices.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button size="lg">
            <Link href="/docs">
              Get Started
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>

          <Button variant="outline" size="lg">
            <Link href="https://github.com">
              GitHub
            </Link>
          </Button>
        </div>
      </section>
    </main>
  )
}