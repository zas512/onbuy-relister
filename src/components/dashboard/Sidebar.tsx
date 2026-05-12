import Link from "next/link";
import { Activity, LayoutGrid, LogIn, ShoppingCart, SlidersHorizontal, Store } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutGrid },
  { title: "Stores", href: "/dashboard/stores", icon: Store },
  { title: "Products", href: "/dashboard/products", icon: ShoppingCart },
  { title: "Rules", href: "/dashboard/rules", icon: SlidersHorizontal },
  { title: "Logs", href: "/dashboard/logs", icon: Activity },
];

interface SidebarProps {
  activePath?: string;
}

function Sidebar({ activePath }: SidebarProps) {
  return (
    <aside className="sticky top-0 z-10 hidden h-screen w-65 flex-col gap-6 border-r border-border bg-sidebar p-6 text-sidebar-foreground lg:flex">
      <div className="space-y-1">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-sidebar-accent-foreground">OnBuy Repricer</p>
        <h1 className="text-2xl font-semibold">Control panel</h1>
        <p className="text-sm text-sidebar-foreground/80">Manage stores, products, rules and repricing logs.</p>
      </div>
      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activePath === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition hover:bg-sidebar-accent/50 hover:text-sidebar-primary-foreground",
                active ? "bg-sidebar-accent text-sidebar-primary-foreground" : "text-sidebar-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.title}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto rounded-3xl border border-border bg-card p-4 text-sm text-sidebar-foreground shadow-sm">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="font-semibold text-sidebar-primary-foreground">Need help?</p>
            <p className="text-xs text-sidebar-foreground/80">Review docs or contact support.</p>
          </div>
          <LogIn className="h-4 w-4" />
        </div>
      </div>
    </aside>
  );
}

export { Sidebar };
