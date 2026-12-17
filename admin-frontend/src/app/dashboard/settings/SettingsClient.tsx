"use client";

import { useCallback, useEffect, useState } from "react";
import { Loader2Icon } from "@/components/icons";
import { ImageUploadField } from "@/components/ImageUploadField";
import { useToast } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { getCustomization, updateCustomization } from "@/lib/api";
import type { Customization } from "@/types";

export function SettingsClient() {
  const { toast } = useToast();
  const [data, setData] = useState<Customization>({
    brandName: "",
    logoUrl: "",
    logoAlt: "",
    copyrightText: "",
    footerIntro: "",
    email: "",
    phone: "",
    location: "",
    socialLinks: [],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setData(await getCustomization());
    } catch {
      toast("Failed to load settings.", "error");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  function set<K extends keyof Customization>(key: K, value: Customization[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateCustomization(data);
      if (res.success) {
        toast("Settings saved.", "success");
      } else {
        toast(res.message ?? "Save failed.", "error");
      }
    } catch {
      toast("Network error.", "error");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="max-w-2xl space-y-6">
        {[1, 2, 3].map((card) => (
          <Card key={card}>
            <CardHeader>
              <Skeleton className="h-5 w-36" />
              <Skeleton className="h-4 w-56" />
            </CardHeader>
            <CardContent className="space-y-4">
              <Skeleton className="h-9 w-full" />
              <Skeleton className="h-9 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="max-w-2xl space-y-6">
      {/* Branding */}
      <Card>
        <CardHeader>
          <CardTitle>Branding</CardTitle>
          <CardDescription>
            Core identity and copyright details for the public site.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="brandName">Brand name</Label>
              <Input
                id="brandName"
                value={data.brandName}
                onChange={(e) => set("brandName", e.target.value)}
                placeholder="Astramind"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="logoAlt">Logo alt text</Label>
              <Input
                id="logoAlt"
                value={data.logoAlt}
                onChange={(e) => set("logoAlt", e.target.value)}
                placeholder="Astramind logo"
              />
            </div>
          </div>

          <ImageUploadField
            id="logoUrl"
            label="Logo image"
            value={data.logoUrl}
            onChange={(url) => set("logoUrl", url)}
            folder="branding"
            hint="Upload a logo (saved to Cloudinary) or paste an HTTPS image URL. Replaces the default mark."
            disabled={saving}
            onUploadingChange={setUploadingLogo}
          />

          <div className="space-y-2">
            <Label htmlFor="copyrightText">Copyright text</Label>
            <Input
              id="copyrightText"
              value={data.copyrightText}
              onChange={(e) => set("copyrightText", e.target.value)}
              placeholder="© Astramind. Made with intent."
            />
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <Card>
        <CardHeader>
          <CardTitle>Footer</CardTitle>
          <CardDescription>
            Shown in the left column of the footer.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="footerIntro">Intro text</Label>
            <Textarea
              id="footerIntro"
              value={data.footerIntro}
              onChange={(e) => set("footerIntro", e.target.value)}
              placeholder="An independent digital studio…"
            />
          </div>
        </CardContent>
      </Card>

      {/* Contact */}
      <Card>
        <CardHeader>
          <CardTitle>Contact information</CardTitle>
          <CardDescription>
            Shown in the &ldquo;Say hello&rdquo; column of the footer.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              value={data.email}
              onChange={(e) => set("email", e.target.value)}
              placeholder="hello@astramind.de"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                type="tel"
                value={data.phone}
                onChange={(e) => set("phone", e.target.value)}
                placeholder="+49 123 456789"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={data.location}
                onChange={(e) => set("location", e.target.value)}
                placeholder="Berlin, Germany"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" disabled={saving || uploadingLogo}>
          {saving && <Loader2Icon className="h-4 w-4" />}
          {saving ? "Saving…" : "Save settings"}
        </Button>
      </div>
    </form>
  );
}
