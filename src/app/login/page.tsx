import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

async function loginAction(formData: FormData) {
  "use server";
  const email = formData.get("email")?.toString() || "";
  const password = formData.get("password")?.toString() || "";
  console.log("User login attempt", { email, password });
}

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <Card className="w-full max-w-md border-border p-8 shadow-lg">
        <CardHeader>
          <CardTitle>Login</CardTitle>
          <CardDescription>Access your OnBuy Repricer dashboard.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form action={loginAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@company.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" placeholder="Enter password" required />
            </div>
            <SubmitButton className="w-full">Sign in</SubmitButton>
          </form>
          <p className="text-sm text-muted-foreground">
            New to OnBuy Repricer? <Link href="/signup" className="font-medium text-primary">Create an account</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
