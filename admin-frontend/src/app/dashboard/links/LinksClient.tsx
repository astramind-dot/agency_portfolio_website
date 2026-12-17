"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Loader2Icon,
  MessageSquareIcon,
  PlusIcon,
  Share2Icon,
  Trash2Icon,
} from "@/components/icons";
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
import { getAgencyLinks, updateAgencyLinks } from "@/lib/api";
import type { AgencyLinks, SocialLink } from "@/types";

export function LinksClient() {
  const { toast } = useToast();
  const [data, setData] = useState<AgencyLinks>({
    whatsappUrl: "",
    facebookMessengerUrl: "",
    socialLinks: [],
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setData(await getAgencyLinks());
    } catch {
      toast("Failed to load links.", "error");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  function setSocialLink(
    index: number,
    field: keyof SocialLink,
    value: string,
  ) {
    setData((prev) => {
      const updated = [...prev.socialLinks];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, socialLinks: updated };
    });
  }

  function addSocialLink() {
    setData((prev) => ({
      ...prev,
      socialLinks: [...prev.socialLinks, { label: "", href: "" }],
    }));
  }

  function removeSocialLink(index: number) {
    setData((prev) => ({
      ...prev,
      socialLinks: prev.socialLinks.filter((_, i) => i !== index),
    }));
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await updateAgencyLinks(data);
      if (res.success) {
        toast("Links saved.", "success");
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
        <Card>
          <CardHeader>
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-64" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="h-9 w-full" />
            <Skeleton className="h-9 w-full" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-56" />
          </CardHeader>
          <CardContent className="space-y-3">
            <Skeleton className="h-20 w-full" />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="max-w-2xl space-y-6">
      {/* Chat widget */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/25">
              <MessageSquareIcon className="h-4 w-4" />
            </div>
            <div>
              <CardTitle>Chat widget</CardTitle>
              <CardDescription className="mt-1">
                Shown in the floating chat button on the public site.
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="whatsapp">WhatsApp URL</Label>
            <Input
              id="whatsapp"
              type="url"
              value={data.whatsappUrl}
              onChange={(e) =>
                setData((prev) => ({ ...prev, whatsappUrl: e.target.value }))
              }
              placeholder="https://wa.me/491234567890"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="fbmsg">Facebook Messenger URL</Label>
            <Input
              id="fbmsg"
              type="url"
              value={data.facebookMessengerUrl}
              onChange={(e) =>
                setData((prev) => ({
                  ...prev,
                  facebookMessengerUrl: e.target.value,
                }))
              }
              placeholder="https://m.me/yourpage"
            />
          </div>
        </CardContent>
      </Card>

      {/* Footer social links */}
      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4 space-y-0">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-indigo-500/15 text-indigo-400 ring-1 ring-indigo-500/25">
              <Share2Icon className="h-4 w-4" />
            </div>
            <div>
              <CardTitle>Footer social links</CardTitle>
              <CardDescription className="mt-1">
                Shown in the &ldquo;Elsewhere&rdquo; section of the footer.
              </CardDescription>
            </div>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addSocialLink}
          >
            <PlusIcon className="h-3.5 w-3.5" />
            Add link
          </Button>
        </CardHeader>
        <CardContent>
          {data.socialLinks.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-zinc-950/40 px-4 py-8 text-center">
              <p className="text-sm text-muted-foreground">
                No social links yet.{" "}
                <button
                  type="button"
                  className="font-medium text-indigo-400 hover:underline cursor-pointer"
                  onClick={addSocialLink}
                >
                  Add one
                </button>
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {data.socialLinks.map((link, i) => (
                // biome-ignore lint/suspicious/noArrayIndexKey: social links do not have stable IDs
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-lg border border-border bg-zinc-950/40 p-3.5"
                >
                  <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label
                        htmlFor={`social-label-${i}`}
                        className="text-xs text-muted-foreground"
                      >
                        Label
                      </Label>
                      <Input
                        id={`social-label-${i}`}
                        value={link.label}
                        onChange={(e) =>
                          setSocialLink(i, "label", e.target.value)
                        }
                        placeholder="e.g. LinkedIn"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label
                        htmlFor={`social-href-${i}`}
                        className="text-xs text-muted-foreground"
                      >
                        URL
                      </Label>
                      <Input
                        id={`social-href-${i}`}
                        type="url"
                        value={link.href}
                        onChange={(e) =>
                          setSocialLink(i, "href", e.target.value)
                        }
                        placeholder="https://linkedin.com/company/..."
                      />
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon-sm"
                    className="mt-6 shrink-0"
                    onClick={() => removeSocialLink(i)}
                    title="Remove"
                    aria-label={`Remove link ${link.label || i + 1}`}
                  >
                    <Trash2Icon className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button type="submit" disabled={saving}>
          {saving && <Loader2Icon className="h-4 w-4" />}
          {saving ? "Saving…" : "Save links"}
        </Button>
      </div>
    </form>
  );
}
