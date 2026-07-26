import { AppShell } from "@/components/app-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Images, FileImage, FolderUp } from "lucide-react";

const uploadMethods = [
  { icon: Camera, label: "Take photo" },
  { icon: Images, label: "Import from gallery" },
  { icon: FileImage, label: "Upload screenshot" },
  { icon: FolderUp, label: "Upload folder / batch" },
];

export default function WardrobePage() {
  return (
    <AppShell>
      <div className="mx-auto max-w-5xl px-6 py-12 sm:px-10">
        <h1 className="text-3xl font-semibold tracking-tight">Wardrobe</h1>
        <p className="mt-2 text-muted-foreground">
          Your digital closet. Cloudinary storage and AI clothing recognition
          connect here in the next build phase.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {uploadMethods.map((m) => (
            <Card key={m.label} className="border-dashed">
              <CardContent className="flex flex-col items-center justify-center gap-3 py-10 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-styliq-gradient-soft">
                  <m.icon className="h-5 w-5 text-primary" />
                </div>
                <p className="text-sm font-medium">{m.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>No items yet</CardTitle>
            <CardDescription>
              Once uploads are wired to Cloudinary and OpenAI Vision, items
              you add will appear here with category, color, material, and
              formality tags — fully editable.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" disabled>
              Upload coming online next phase
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
