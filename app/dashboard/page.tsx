import { currentUser } from "@clerk/nextjs/server";
import { AppShell } from "@/components/app-shell";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CloudSun,
  Shirt,
  Sparkles,
  TrendingUp,
  Shirt as ShirtIcon,
} from "lucide-react";

const widgets = [
  {
    icon: CloudSun,
    title: "Today's weather",
    description: "Live conditions will feed your daily outfit once WeatherAPI is connected.",
  },
  {
    icon: Sparkles,
    title: "Today's outfit",
    description: "Your first AI-generated outfit appears here once your wardrobe has a few items.",
  },
  {
    icon: Shirt,
    title: "Wardrobe statistics",
    description: "Most worn, least worn, and color distribution populate as you add items.",
  },
  {
    icon: TrendingUp,
    title: "Weekly insights",
    description: "Pattern call-outs like 'you wore black 6 times this week' land here.",
  },
];

export default async function DashboardPage() {
  const user = await currentUser();
  const firstName = user?.firstName ?? "there";

  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-10">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Good to see you</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight">
              Hey {firstName}
            </h1>
          </div>
          <Badge variant="gradient">Foundation build · Phase 1</Badge>
        </div>

        <Card className="mt-8 border-dashed">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <ShirtIcon className="h-4 w-4 text-primary" />
              Add your first wardrobe item to activate your stylist
            </CardTitle>
            <CardDescription>
              Dashboard widgets below come alive once wardrobe uploads, AI
              recognition, and the recommendation engine ship in the next
              build phase.
            </CardDescription>
          </CardHeader>
        </Card>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {widgets.map((w) => (
            <Card key={w.title}>
              <CardHeader>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-styliq-gradient-soft">
                  <w.icon className="h-4 w-4 text-primary" />
                </div>
                <CardTitle className="mt-3 text-[15px]">{w.title}</CardTitle>
                <CardDescription>{w.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex h-24 items-center justify-center rounded-lg border border-dashed border-border text-xs text-muted-foreground">
                  Coming online next phase
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
