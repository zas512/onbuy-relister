import { Button } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";

async function signupAction(formData: FormData) {
  "use server";
  const name = formData.get("name")?.toString() || "";
  const email = formData.get("email")?.toString() || "";
  const password = formData.get("password")?.toString() || "";
  console.log("New user signup", { name, email, password });
}

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <Card className="w-full max-w-md border-border p-8 shadow-lg">
        <CardHeader>
          <CardTitle>Sign up</CardTitle>
          <CardDescription>Create your OnBuy Repricer account.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form action={signupAction} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your name" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@company.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" placeholder="Create password" required />
            </div>
            <SubmitButton className="w-full">Create account</SubmitButton>
          </form>
          <p className="text-sm text-muted-foreground">
            Already have an account? <Link href="/login" className="font-medium text-primary">Login</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
