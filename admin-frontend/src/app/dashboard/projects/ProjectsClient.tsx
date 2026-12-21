"use client";

import { useCallback, useEffect, useState } from "react";
import { ConfirmDialog } from "@/components/ConfirmDialog";
import { ImageUploadField } from "@/components/ImageUploadField";
import {
  ExternalLinkIcon,
  EyeIcon,
  EyeOffIcon,
  FolderKanbanIcon,
  Loader2Icon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  Trash2Icon,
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
import {
  createProject,
  deleteProject,
  getProjects,
  updateProject,
} from "@/lib/api";
import type { Project, PublishStatus } from "@/types";

// ── Helpers ───────────────────────────────────────────────────────────────────

const STATUSES: PublishStatus[] = ["DRAFT", "PUBLISHED", "ARCHIVED"];

const COVER_STYLES = [
  "cover-pharmacy",
  "cover-geco",
  "cover-caresine",
  "cover-rental",
  "cover-blue",
  "cover-green",
  "cover-purple",
  "cover-dark",
  "",
];

function statusBadge(s: PublishStatus) {
  if (s === "PUBLISHED") return <Badge variant="success">{s}</Badge>;
  if (s === "DRAFT") return <Badge variant="warning">{s}</Badge>;
  return <Badge variant="secondary">{s}</Badge>;
}

// Generate a timestamp-based fallback slug/id when initializing the creation modal; user edits can override before POST /api/projects.
function newBlankProject(): Omit<Project, "id"> & { id: string } {
  return {
    id: `project-${Date.now()}`,
    title: "",
    category: "",
    summary: "",
    coverStyle: "",
    sortOrder: 0,
    status: "DRAFT",
    isConcept: false,
    websiteUrl: "",
    imageUrl: "",
  };
}

// ── Modal ─────────────────────────────────────────────────────────────────────

type ModalMode = "create" | "edit";

function ProjectModal({
  mode,
  initial,
  onClose,
  onSaved,
}: {
  mode: ModalMode;
  initial: Project;
  onClose: () => void;
  onSaved: () => void;
}) {
  const { toast } = useToast();
  const [form, setForm] = useState<Project>(initial);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  function set<K extends keyof Project>(key: K, value: Project[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!form.title.trim()) return toast("Title is required.", "error");
    if (!form.category.trim()) return toast("Category is required.", "error");
    if (!form.summary.trim()) return toast("Summary is required.", "error");

    setSaving(true);
    try {
      const res =
        mode === "create"
          ? await createProject(form)
          : await updateProject(form.id, form);
      if (res.success) {
        toast(
          mode === "create" ? "Project created." : "Project updated.",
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
    <Dialog open onOpenChange={(open) => !open && !saving && !uploadingImage && onClose()}>
      <DialogContent
        className="max-w-xl"
        onClose={() => !saving && !uploadingImage && onClose()}
      >
        <DialogHeader>
          <DialogTitle>
            {mode === "create" ? "New project" : "Edit project"}
          </DialogTitle>
          <DialogDescription>
            {mode === "create"
              ? "Add a portfolio entry to showcase on the public website."
              : "Update project details and publishing status."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-5 px-6 py-5">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">
                Title <span className="text-red-400">*</span>
              </Label>
              <Input
                id="title"
                value={form.title}
                onChange={(e) => set("title", e.target.value)}
                placeholder="Project name"
                required
              />
            </div>

            {/* Category + Sort Order */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="category">
                  Category <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="category"
                  value={form.category}
                  onChange={(e) => set("category", e.target.value)}
                  placeholder="e.g. Web Design"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sortOrder">Sort order</Label>
                <Input
                  id="sortOrder"
                  type="number"
                  min={0}
                  value={form.sortOrder}
                  onChange={(e) => set("sortOrder", Number(e.target.value))}
                />
              </div>
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <Label htmlFor="summary">
                Summary <span className="text-red-400">*</span>
              </Label>
              <Textarea
                id="summary"
                value={form.summary}
                onChange={(e) => set("summary", e.target.value)}
                placeholder="One-line description shown on the portfolio card"
                required
              />
            </div>

            {/* Website URL */}
            <div className="space-y-2">
              <Label htmlFor="websiteUrl">Website URL</Label>
              <Input
                id="websiteUrl"
                type="url"
                value={form.websiteUrl ?? ""}
                onChange={(e) => set("websiteUrl", e.target.value)}
                placeholder="https://client-domain.com"
              />
              <p className="text-xs text-muted-foreground">
                Clicking the project card opens this URL in a new tab.
              </p>
            </div>

            {/* Image Upload / URL */}
            <ImageUploadField
              id="imageUrl"
              label="Project thumbnail image"
              value={form.imageUrl ?? ""}
              onChange={(url) => set("imageUrl", url)}
              folder="projects"
              hint="Upload an image (saved to Cloudinary) or paste an HTTPS image URL."
              disabled={saving}
              onUploadingChange={setUploadingImage}
            />

            {/* Cover Style + Status */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="coverStyle">Cover style</Label>
                <Select
                  id="coverStyle"
                  value={form.coverStyle}
                  onChange={(e) => set("coverStyle", e.target.value)}
                >
                  {COVER_STYLES.map((s) => (
                    <option key={s} value={s} className="bg-zinc-900">
                      {s || "(none)"}
                    </option>
                  ))}
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select
                  id="status"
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
            </div>

            {/* Is Concept */}
            <label
              htmlFor="isConcept"
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-zinc-950/50 px-3.5 py-2.5 transition-colors hover:border-zinc-700"
            >
              <Checkbox
                id="isConcept"
                checked={form.isConcept ?? false}
                onCheckedChange={(checked) => set("isConcept", checked)}
              />
              <span className="text-sm text-zinc-200">
                Mark as concept preview
              </span>
            </label>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              disabled={saving || uploadingImage}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={saving || uploadingImage}>
              {saving && <Loader2Icon className="h-4 w-4" />}
              {saving
                ? "Saving…"
                : mode === "create"
                  ? "Create project"
                  : "Save changes"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

// ── Main component ────────────────────────────────────────────────────────────

export function ProjectsClient() {
  const { toast } = useToast();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [modal, setModal] = useState<{
    mode: ModalMode;
    project: Project;
  } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<Project | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setProjects(await getProjects());
    } catch {
      toast("Failed to load projects.", "error");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  function openCreate() {
    setModal({ mode: "create", project: newBlankProject() as Project });
  }

  function openEdit(p: Project) {
    setModal({ mode: "edit", project: { ...p } });
  }

  async function handleDelete(id: string) {
    setDeleting(id);
    try {
      const res = await deleteProject(id);
      if (res.success) {
        toast("Project deleted.", "success");
        setProjects((prev) => prev.filter((p) => p.id !== id));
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

  async function toggleStatus(p: Project) {
    const next: PublishStatus =
      p.status === "PUBLISHED" ? "DRAFT" : "PUBLISHED";
    try {
      const res = await updateProject(p.id, { status: next });
      if (res.success) {
        toast(
          `Project ${next === "PUBLISHED" ? "published" : "unpublished"}.`,
          "success",
        );
        setProjects((prev) =>
          prev.map((x) => (x.id === p.id ? { ...x, status: next } : x)),
        );
      } else {
        toast(res.message ?? "Update failed.", "error");
      }
    } catch {
      toast("Network error.", "error");
    }
  }

  const filtered = projects.filter((p) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.status.toLowerCase().includes(q)
    );
  });

  return (
    <>
      {modal && (
        <ProjectModal
          mode={modal.mode}
          initial={modal.project}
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
        title="Delete project"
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
          {projects.length > 0 && (
            <div className="relative w-full max-w-xs">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter projects…"
                className="pl-9"
              />
            </div>
          )}
          <p className="text-sm text-muted-foreground whitespace-nowrap">
            {projects.length} project{projects.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button onClick={openCreate}>
          <PlusIcon className="h-4 w-4" />
          New project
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
                  <Skeleton className="h-4 w-44" />
                  <Skeleton className="h-3 w-28" />
                </div>
                <div className="flex items-center gap-2">
                  <Skeleton className="h-6 w-20 rounded-full" />
                  <Skeleton className="h-8 w-16" />
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : projects.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-20 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400 ring-1 ring-indigo-500/25">
              <FolderKanbanIcon className="h-6 w-6" />
            </div>
            <CardTitle className="mb-1.5 text-base">No projects yet</CardTitle>
            <CardDescription className="mb-6 max-w-sm">
              Create your first portfolio project to display it on the public
              website.
            </CardDescription>
            <Button onClick={openCreate}>
              <PlusIcon className="h-4 w-4" />
              New project
            </Button>
          </CardContent>
        </Card>
      ) : (
        <Card className="overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="hover:bg-transparent">
                <TableHead>Title</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Order</TableHead>
                <TableHead>Domain</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="py-12 text-center text-sm text-muted-foreground"
                  >
                    No projects match &ldquo;{search}&rdquo;.
                  </TableCell>
                </TableRow>
              ) : (
                filtered.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">
                          {p.title}
                        </span>
                        {p.isConcept && (
                          <Badge
                            variant="outline"
                            className="px-1.5 py-0 text-[10px]"
                          >
                            concept
                          </Badge>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {p.category}
                    </TableCell>
                    <TableCell>{statusBadge(p.status)}</TableCell>
                    <TableCell className="tabular-nums text-muted-foreground">
                      {p.sortOrder}
                    </TableCell>
                    <TableCell>
                      {p.websiteUrl ? (
                        <a
                          href={p.websiteUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex max-w-[180px] items-center gap-1 text-xs text-indigo-400 hover:underline"
                        >
                          <span className="truncate">
                            {p.websiteUrl.replace(/^https?:\/\//, "")}
                          </span>
                          <ExternalLinkIcon className="h-3 w-3 shrink-0" />
                        </a>
                      ) : (
                        <span className="text-xs text-muted-foreground/50">
                          —
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => toggleStatus(p)}
                          title={
                            p.status === "PUBLISHED" ? "Unpublish" : "Publish"
                          }
                          aria-label={
                            p.status === "PUBLISHED"
                              ? `Unpublish ${p.title}`
                              : `Publish ${p.title}`
                          }
                        >
                          {p.status === "PUBLISHED" ? (
                            <EyeOffIcon className="h-4 w-4" />
                          ) : (
                            <EyeIcon className="h-4 w-4" />
                          )}
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openEdit(p)}
                        >
                          <PencilIcon className="h-3.5 w-3.5" />
                          Edit
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          disabled={deleting === p.id}
                          onClick={() => setConfirmDelete(p)}
                        >
                          {deleting === p.id ? (
                            <Loader2Icon className="h-3.5 w-3.5" />
                          ) : (
                            <Trash2Icon className="h-3.5 w-3.5" />
                          )}
                          Delete
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </Card>
      )}
    </>
  );
}
