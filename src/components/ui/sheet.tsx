"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const SheetContext = React.createContext<{
  open: boolean;
  setOpen(value: boolean): void;
} | null>(null);

function Sheet({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);
  return <SheetContext.Provider value={{ open, setOpen }}>{children}</SheetContext.Provider>;
}

function SheetTrigger({ children, asChild }: { children: React.ReactNode; asChild?: boolean }) {
  const context = React.useContext(SheetContext);
  if (!context) return null;

  const childElement = React.Children.only(children) as React.ReactElement;
  const props = {
    onClick(event: React.MouseEvent<HTMLButtonElement>) {
      context.setOpen(true);
      const childOnClick = (childElement.props as any).onClick;
      if (typeof childOnClick === "function") {
        childOnClick(event);
      }
    },
  };

  if (asChild) {
    return React.cloneElement(childElement, props);
  }

  return <button type="button" {...props}>{children}</button>;
}

const SheetContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, children, ...props }, ref) => {
  const context = React.useContext(SheetContext);
  if (!context) return null;

  return (
    <>
      {context.open ? (
        <div className="fixed inset-0 z-50 flex items-end bg-background/60 backdrop-blur-sm">
          <div
            ref={ref}
            className={cn(
              "relative w-full rounded-t-3xl border border-border bg-card p-6 shadow-xl sm:mx-auto sm:mb-16 sm:max-w-md",
              className
            )}
            {...props}
          >
            <button
              type="button"
              onClick={() => context.setOpen(false)}
              className="absolute right-4 top-4 rounded-full p-1 text-muted-foreground hover:bg-muted/70 hover:text-foreground"
            >
              <span className="sr-only">Close</span>
              ✕
            </button>
            {children}
          </div>
        </div>
      ) : null}
    </>
  );
});
SheetContent.displayName = "SheetContent";

const SheetHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("space-y-2", className)} {...props} />
);

const SheetTitle = ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
  <h2 className={cn("text-lg font-semibold", className)} {...props} />
);

const SheetDescription = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p className={cn("text-sm text-muted-foreground", className)} {...props} />
);

export { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle, SheetDescription };
