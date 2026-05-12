import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-16 text-foreground">
      <div className="w-full max-w-5xl">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
          <section className="space-y-6 rounded-3xl border border-border bg-card p-10 shadow-sm">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.24em] text-muted-foreground">OnBuy Repricer</p>
              <h1 className="text-4xl font-semibold tracking-tight">Mock SaaS dashboard for OnBuy repricing.</h1>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground">
                Manage multiple OnBuy stores, import listings, create repricing rules, and run sync simulations using local mock data. The UI is built with Next.js, Tailwind CSS and shadcn-style components.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/signup">
                <Button className="w-full sm:w-auto">Start free trial</Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" className="w-full sm:w-auto">Login</Button>
              </Link>
            </div>
          </section>
          <Card className="rounded-3xl border-border bg-[#f8fafc] p-8">
            <CardHeader>
              <CardTitle>What you can do</CardTitle>
              <CardDescription>Explore the dashboard to manage stores, listings, rules and log simulations.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li>• Add and edit multiple OnBuy stores.</li>
                <li>• Import mock products for any connected store.</li>
                <li>• Create rules with minimum margin, price bounds, and shipping costs.</li>
                <li>• Run a sync simulation to update prices and generate activity logs.</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
