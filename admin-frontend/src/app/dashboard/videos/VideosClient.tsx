"use client";

import { useCallback, useEffect, useState } from "react";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import {
  ExternalLinkIcon,
  EyeIcon,
  EyeOffIcon,
  Loader2Icon,
  PencilIcon,
  PlayIcon,
  PlusIcon,
  SearchIcon,
  Trash2Icon,
  VideoIcon,
} from "@/components/icons";
import { useToast } from "@/components/Toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { createVideo, deleteVideo, getVideos, updateVideo } from "@/lib/api";
import {
  extractYouTubeVideoId,
  normalizeYouTubeVideoId,
} from "@/lib/youtube";
import type { PublishStatus, Video } from "@/types";

const STATUSES: PublishStatus[] = ["DRAFT", "PUBLISHED", "ARCHIVED"];

function statusBadge(s: PublishStatus) {
  if (s === "PUBLISHED") return <Badge variant="success">{s}</Badge>;
  if (s === "DRAFT") return <Badge variant="warning">{s}</Badge>;
  return <Badge variant="secondary">{s}</Badge>;
}

function newBlankVideo(): Video {
  return {
    id: `video-${Date.now()}`,
    slug: "",
    title: "",
    description: "",
    category: "Studio film",
    youtubeVideoId: "",
    sortOrder: 0,
    status: "DRAFT",
    isSample: false,
  };
}

// ── Modal ─────────────────────────────────────────────────────────────────────

type ModalMode = "create" | "edit";

function VideoModal({
  mode,
  initial,
  onClose,
  onSaved,
}: {
  mode: ModalMode;
  initial: Video;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { toast } = useToast();
  const [form, setForm] = useState<Video>(initial);
  const [saving, setSaving] = useState(false);

  const extractedVideoId = extractYouTubeVideoId(form.youtubeVideoId);

  function set<K extends keyof Video>(key: K, value: Video[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) return toast("Title is required.", "error");
    if (!extractedVideoId)
      return toast(
        "Please enter a valid YouTube URL or 11-character video ID.",
        "error",
      );
    if (!form.slug.trim()) return toast("Slug is required.", "error");

    const payload: Video = {
      ...form,
      youtubeVideoId: extractedVideoId,
    };

    setSaving(true);
    try {
      const res =
        mode === "create"
          ? await createVideo(payload)
          : await updateVideo(payload.id, payload);
      if (res.success) {
        toast(
          mode === "create" ? "Video created." : "Video updated.",
          "success",
        );
        onSaved();
      } else {
        toast(res.message ?? "Save failed.", "error");
      }
    } catch {
      toast("Network error.", "error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && !saving && onClose()}>
      <DialogContent
        className="max-w-xl"
        onClose={() => !saving && onClose()}
      >
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "Add video" : "Edit video"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Add a YouTube video entry to display on the public website."
              : "Update video metadata and publishing status."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 px-6 py-5">
            <div className="space-y-2">
              <Label htmlFor="v-youtubeVideoId">
                YouTube URL or Video ID <span className="text-red-400">*</span>
              </Label>
              <Input
                id="v-youtubeVideoId"
                value={form.youtubeVideoId}
                onChange={(e) => set("youtubeVideoId", e.target.value)}
                placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ or dQw4w9WgXcQ"
                required
              />
              {form.youtubeVideoId.trim() ? (
                extractedVideoId ? (
                  <p className="text-xs text-muted-foreground">
                    Detected video ID:{" "}
                    <code className="rounded bg-zinc-900 px-1.5 py-0.5 font-mono text-emerald-400">
                      {extractedVideoId}
                    </code>
                  </p>
                ) : (
                  <p className="text-xs text-red-400">
                    Could not detect a valid YouTube video ID from this input.
                  </p>
                )
              ) : (
                <p className="text-xs text-muted-foreground">
                  Paste any YouTube link (watch, youtu.be, shorts, embed) or the
                  11-character video ID.
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="v-title">
                Title <span className="text-red-400">*</span>
              </Label>
              <Input
                id="v-title"
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="Video title"
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="v-slug">
                  Slug <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="v-slug"
                  value={form.slug}
                  onChange={(e) =>
                    set(
                      "slug",
                      e.target.value
                        .toLowerCase()
                        .replace(/\s+/g, "-")
                        .replace(/[^a-z0-9-]/g, ""),
                    )
                  }
                  placeholder="video-slug"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="v-category">Category</Label>
                <Input
                  id="v-category"
                  value={form.category}
                  onChange={(e) => set("category", e.target.value)}
                  placeholder="Studio film"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="v-description">Description</Label>
              <Textarea
                id="v-description"
                value={form.description}
                onChange={(e) => set("description", e.target.value)}
                placeholder="Short description shown below the video"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <Label htmlFor="v-status">Status</Label>
                <Select
                  id="v-status"
                  value={form.status}
                  onChange={(e) =>
                    set("status", e.target.value as PublishStatus)
                  }
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s} className="bg-zinc-900">
                      {s}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="v-sortOrder">Sort order</Label>
                <Input
                  id="v-sortOrder"
                  type="number"
                  min={0}
                  value={form.sortOrder}
                  onChange={(e) => set("sortOrder", Number(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="v-publishedAt">Published date</Label>
                <Input
                  id="v-publishedAt"
                  type="date"
                  value={form.publishedAt ?? ""}
                  onChange={(e) => set("publishedAt", e.target.value)}
                />
              </div>
            </div>

            <label
              htmlFor="v-isSample"
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-zinc-950/50 px-3.5 py-2.5 transition-colors hover:border-zinc-700"
            >
              <Checkbox
                id="v-isSample"
                checked={form.isSample ?? false}
                onCheckedChange={(checked) => set("isSample", checked)}
              />
              <span className="text-sm text-zinc-200">
                Sample / placeholder video
              </span>
            </label>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving && <Loader2Icon className="h-4 w-4" />}
              {saving
                ? "Saving…"
                : mode === "create"
                  ? "Add video"
                  : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── Main ──────────────────────────────────────────────────────────────────────

export function VideosClient() {
  const { toast } = useToast();
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<{
    mode: ModalMode;
    video: Video;
  } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Video | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setVideos(await getVideos());
    } catch {
      toast("Failed to load videos.", "error");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleDelete(id: string) {
    setDeleting(id);
    try {
      const res = await deleteVideo(id);
      if (res.success) {
        toast("Video deleted.", "success");
        setVideos((prev) => prev.filter((v) => v.id !== id));
        setConfirmDelete(null);
      } else {
        toast(res.message ?? "Delete failed.", "error");
      }
    } catch {
      toast("Network error.", "error");
    } finally {
      setDeleting(null);
    }
  }

  async function toggleStatus(v: Video) {
    const next: PublishStatus =
      v.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    try {
      const res = await updateVideo(v.id, { status: next });
      if (res.success) {
        setVideos((prev) =>
          prev.map((x) => (x.id === v.id ? { ...x, status: next } : x)),
        );
        toast(
          `Video ${next === "PUBLISHED" ? "published" : "unpublished"}.`,
          "success",
        );
      } else {
        toast(res.message ?? "Update failed.", "error");
      }
    } catch {
      toast("Network error.", "error");
    }
  }

  const filtered = videos.filter((v) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      v.title.toLowerCase().includes(q) ||
      v.category.toLowerCase().includes(q) ||
      v.youtubeVideoId.toLowerCase().includes(q)
    );
  });

  return (
    <>
      {modal && (
        <VideoModal
          mode={modal.mode}
          initial={modal.video}
          onClose={() => setModal(null)}
          onSaved={() => {
            setModal(null);
            load();
          }}
        />
      )}

      <ConfirmDialog
        open={confirmDelete !== null}
        onOpenChange={(open) => !open && setConfirmDelete(null)}
        title="Delete video"
        description={
          confirmDelete
            ? `Are you sure you want to delete "${confirmDelete.title}"? This action cannot be undone.`
            : ""
        }
        loading={deleting !== null}
        onConfirm={() => confirmDelete && handleDelete(confirmDelete.id)}
      />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-3">
          {videos.length > 0 && (
            <div className="relative w-full max-w-xs">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter videos…"
                className="pl-9"
              />
            </div>
          )}
          <p className="text-sm text-muted-foreground whitespace-nowrap">
            {videos.length} video{videos.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button
          onClick={() => setModal({ mode: "create", video: newBlankVideo() })}
        >
          <PlusIcon className="h-4 w-4" />
          Add video
        </Button>
      </div>

      {loading ? (
        <Card className="overflow-hidden">
          <div className="divide-y divide-border p-4 space-y-4">
            {[1, 2, 3, 4].map((row) => (
              <div
                key={row}
                className="flex items-center justify-between gap-4 pt-4 first:pt-0"
              >
                <div className="space-y-2">
                  <Skeleton className="h-4 w-48" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <div className="flex items-center gap-2">
                  <Skeleton className="h-6 w-20 rounded-full" />
                  <Skeleton className="h-8 w-16" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : videos.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400 ring-1 ring-rose-500/25">
              <VideoIcon className="h-6 w-6" />
            </div>
            <CardTitle className="mb-1.5 text-base">No videos yet</CardTitle>
            <CardDescription className="mb-6 max-w-sm">
              Add your first YouTube video entry to showcase on the public
              website.
            </CardDescription>
            <Button
              onClick={() =>
                setModal({ mode: "create", video: newBlankVideo() })
              }
            >
              <PlusIcon className="h-4 w-4" />
              Add first video
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Title</TableHead>
                <TableHead>YouTube ID</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={5}
                    className="py-12 text-center text-sm text-muted-foreground"
                  >
                    No videos match &ldquo;{search}&rdquo;.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((v) => {
                  const videoId = normalizeYouTubeVideoId(v.youtubeVideoId);
                  return (
                  <TableRow key={v.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">
                          {v.title}
                        </span>
                        {v.isSample && (
                          <Badge
                            variant="outline"
                            className="px-1.5 py-0 text-[10px]"
                          >
                            sample
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      <a
                        href={`https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-zinc-900 px-2 py-1 font-mono text-xs text-indigo-400 ring-1 ring-border transition-colors hover:border-indigo-500/40 hover:text-indigo-300"
                      >
                        <PlayIcon className="h-3 w-3 text-rose-400" />
                        {videoId}
                        <ExternalLinkIcon className="h-3 w-3 opacity-60" />
                      </a>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {v.category}
                    </TableCell>
                    <TableCell>{statusBadge(v.status)}</TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => toggleStatus(v)}
                          title={
                            v.status === "PUBLISHED" ? "Unpublish" : "Publish"
                          }
                          aria-label={
                            v.status === "PUBLISHED"
                              ? `Unpublish ${v.title}`
                              : `Publish ${v.title}`
                          }
                        >
                          {v.status === "PUBLISHED" ? (
                            <EyeOffIcon className="h-4 w-4" />
                          ) : (
                            <EyeIcon className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            setModal({ mode: "edit", video: { ...v } })
                          }
                        >
                          <PencilIcon className="h-3.5 w-3.5" />
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          disabled={deleting === v.id}
                          onClick={() => setConfirmDelete(v)}
                        >
                          {deleting === v.id ? (
                            <Loader2Icon className="h-3.5 w-3.5" />
                          ) : (
                            <Trash2Icon className="h-3.5 w-3.5" />
                          )}
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                  );
                })
              )}
            </TableBody>
          </Table>
        </Card>
      )}
    </>
  );
}
