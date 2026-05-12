import * as React from "react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { VariantProps } from "class-variance-authority";

interface SubmitButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  variant?: "default" | "outline" | "secondary" | "ghost" | "destructive" | "link";
  size?: "default" | "xs" | "sm" | "lg" | "icon" | "icon-xs" | "icon-sm" | "icon-lg";
}

function SubmitButton({ className, variant = "default", size = "default", ...props }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { SubmitButton };
