"use client";

import { useId, useRef, useState } from "react";
import {
  ImageIcon,
  Loader2Icon,
  Trash2Icon,
  UploadIcon,
} from "@/components/icons";
import { useToast } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { uploadImage } from "@/lib/api";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
  "image/avif",
]);

type ImageUploadFieldProps = {
  id?: string;
  label: string;
  value: string;
  onChange: (url: string) => void;
  folder: "projects" | "branding" | "general";
  placeholder?: string;
  hint?: string;
  disabled?: boolean;
  onUploadingChange?: (uploading: boolean) => void;
};

export function ImageUploadField({
  id,
  label,
  value,
  onChange,
  folder,
  placeholder = "https://res.cloudinary.com/...",
  hint,
  disabled = false,
  onUploadingChange,
}: ImageUploadFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const [uploading, setUploading] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);

  function setBusy(next: boolean) {
    setUploading(next);
    onUploadingChange?.(next);
  }

  async function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    if (!ALLOWED_TYPES.has(file.type)) {
      toast("Please choose a PNG, JPG, WEBP, GIF, SVG, or AVIF image.", "error");
      return;
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      toast("Image size must be 5 MB or smaller.", "error");
      return;
    }

    setBusy(true);
    try {
      const res = await uploadImage(file, folder);
      if (res.success && res.data?.url) {
        setPreviewFailed(false);
        onChange(res.data.url);
        toast("Image uploaded to Cloudinary.", "success");
      } else {
        toast(res.message ?? "Image upload failed.", "error");
      }
    } catch {
      toast("Network error while uploading image.", "error");
    } finally {
      setBusy(false);
    }
  }

  const trimmedValue = value.trim();

  return (
    <div className="space-y-2">
      <Label htmlFor={inputId}>{label}</Label>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml,image/avif"
        className="hidden"
        onChange={handleFileSelect}
        disabled={disabled || uploading}
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <Input
          id={inputId}
          type="url"
          value={value}
          onChange={(e) => {
            setPreviewFailed(false);
            onChange(e.target.value);
          }}
          placeholder={placeholder}
          disabled={disabled || uploading}
          className="flex-1"
        />
        <div className="flex items-center gap-2 shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled || uploading}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ? (
              <Loader2Icon className="h-3.5 w-3.5" />
            ) : (
              <UploadIcon className="h-3.5 w-3.5" />
            )}
            {uploading ? "Uploading…" : trimmedValue ? "Replace" : "Upload"}
          </Button>
          {trimmedValue && (
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              disabled={disabled || uploading}
              onClick={() => {
                setPreviewFailed(false);
                onChange("");
              }}
              title="Remove image"
              aria-label={`Remove ${label}`}
            >
              <Trash2Icon className="h-4 w-4 text-muted-foreground" />
            </Button>
          )}
        </div>
      </div>

      {trimmedValue && !previewFailed && (
        <div className="flex items-center gap-3 rounded-lg border border-border bg-zinc-950/50 p-2.5">
          <div className="relative flex h-14 w-20 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-zinc-900">
            {/* biome-ignore lint/performance/noImgElement: admin preview renders arbitrary uploaded/external URLs */}
            <img
              src={trimmedValue}
              alt={`${label} preview`}
              className="h-full w-full object-cover"
              onError={() => setPreviewFailed(true)}
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-zinc-200">Image preview</p>
            <p className="truncate font-mono text-[11px] text-muted-foreground">
              {trimmedValue}
            </p>
          </div>
        </div>
      )}

      {trimmedValue && previewFailed && (
        <div className="flex items-center gap-2 rounded-lg border border-dashed border-border bg-zinc-950/40 px-3 py-2 text-xs text-muted-foreground">
          <ImageIcon className="h-4 w-4 shrink-0" />
          <span>Preview unavailable for this URL.</span>
        </div>
      )}

      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  );
}
