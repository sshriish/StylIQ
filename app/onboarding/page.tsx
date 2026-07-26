import { redirect } from "next/navigation";
import { auth, currentUser } from "@clerk/nextjs/server";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import Link from "next/link";

export default async function OnboardingPage() {
  const { userId } = await auth();
  if (!userId) redirect("/sign-in");

  const user = await currentUser();

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary/40 px-4">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-styliq-gradient-soft">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <CardTitle className="mt-4 text-xl">
            Let&apos;s get to know you, {user?.firstName ?? "friend"}
          </CardTitle>
          <CardDescription>
            The conversational onboarding — body profile, style preferences,
            lifestyle, and budget, asked one natural question at a time by
            the AI stylist — lands in the next build phase alongside the
            wardrobe upload flow.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-full">
            <Link href="/dashboard">Continue to dashboard for now</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
