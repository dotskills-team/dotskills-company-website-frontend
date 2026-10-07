"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Underline from "@tiptap/extension-underline";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import Youtube from "@tiptap/extension-youtube";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  Bold,
  Check,
  Code,
  Heading1,
  Heading2,
  Heading3,
  ImagePlus,
  Italic,
  Link as LinkIcon,
  Link2Off,
  List,
  ListOrdered,
  Loader2,
  Minus,
  Quote,
  Redo2,
  Strikethrough,
  Underline as UnderlineIcon,
  Undo2,
  Video,
  X,
} from "lucide-react";
import { toast } from "sonner";

interface RichTextEditorProps {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string | undefined;
  disabled?: boolean | undefined;
  error?: string | undefined;
  minHeight?: number | undefined;
  /** Upload a file and return its public URL (e.g. your Cloudinary upload). */
  onImageUpload?: ((file: File) => Promise<string>) | undefined;
}

/* ───────── toolbar primitives ───────── */

interface ToolButtonProps {
  label: string;
  onClick: () => void;
  active?: boolean | undefined;
  disabled?: boolean | undefined;
  children: React.ReactNode;
}

function ToolButton({ label, onClick, active, disabled, children }: ToolButtonProps) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active ?? false}
      disabled={disabled ?? false}
      // keep editor focus/selection when clicking toolbar buttons
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      className={[
        "inline-flex h-8 w-8 items-center justify-center rounded-md text-sm transition-colors",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        "disabled:cursor-not-allowed disabled:opacity-40",
        active
          ? "bg-primary text-primary-foreground shadow-sm"
          : "text-muted-foreground hover:bg-muted hover:text-foreground",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function Divider() {
  return <span className="mx-1 h-5 w-px bg-border" aria-hidden="true" />;
}

/* ───────── toolbar ───────── */

type Panel = "link" | "image" | "video" | null;

interface ToolbarProps {
  editor: Editor;
  disabled?: boolean | undefined;
  uploading: boolean;
  panel: Panel;
  togglePanel: (panel: Panel) => void;
}

function Toolbar({ editor, disabled, uploading, panel, togglePanel }: ToolbarProps) {
  const icon = "h-4 w-4";

  return (
    <div className="flex flex-wrap items-center gap-0.5 border-b bg-muted/40 px-2 py-1.5">
      <ToolButton label="Undo" disabled={disabled || !editor.can().undo()} onClick={() => editor.chain().focus().undo().run()}>
        <Undo2 className={icon} />
      </ToolButton>
      <ToolButton label="Redo" disabled={disabled || !editor.can().redo()} onClick={() => editor.chain().focus().redo().run()}>
        <Redo2 className={icon} />
      </ToolButton>

      <Divider />

      <ToolButton label="Heading 1" disabled={disabled} active={editor.isActive("heading", { level: 1 })} onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}>
        <Heading1 className={icon} />
      </ToolButton>
      <ToolButton label="Heading 2" disabled={disabled} active={editor.isActive("heading", { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>
        <Heading2 className={icon} />
      </ToolButton>
      <ToolButton label="Heading 3" disabled={disabled} active={editor.isActive("heading", { level: 3 })} onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}>
        <Heading3 className={icon} />
      </ToolButton>

      <Divider />

      <ToolButton label="Bold" disabled={disabled} active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()}>
        <Bold className={icon} />
      </ToolButton>
      <ToolButton label="Italic" disabled={disabled} active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()}>
        <Italic className={icon} />
      </ToolButton>
      <ToolButton label="Underline" disabled={disabled} active={editor.isActive("underline")} onClick={() => editor.chain().focus().toggleUnderline().run()}>
        <UnderlineIcon className={icon} />
      </ToolButton>
      <ToolButton label="Strikethrough" disabled={disabled} active={editor.isActive("strike")} onClick={() => editor.chain().focus().toggleStrike().run()}>
        <Strikethrough className={icon} />
      </ToolButton>
      <ToolButton label="Inline code" disabled={disabled} active={editor.isActive("code")} onClick={() => editor.chain().focus().toggleCode().run()}>
        <Code className={icon} />
      </ToolButton>

      <Divider />

      <ToolButton label="Bullet list" disabled={disabled} active={editor.isActive("bulletList")} onClick={() => editor.chain().focus().toggleBulletList().run()}>
        <List className={icon} />
      </ToolButton>
      <ToolButton label="Numbered list" disabled={disabled} active={editor.isActive("orderedList")} onClick={() => editor.chain().focus().toggleOrderedList().run()}>
        <ListOrdered className={icon} />
      </ToolButton>
      <ToolButton label="Quote" disabled={disabled} active={editor.isActive("blockquote")} onClick={() => editor.chain().focus().toggleBlockquote().run()}>
        <Quote className={icon} />
      </ToolButton>
      <ToolButton label="Divider line" disabled={disabled} onClick={() => editor.chain().focus().setHorizontalRule().run()}>
        <Minus className={icon} />
      </ToolButton>

      <Divider />

      <ToolButton label="Align left" disabled={disabled} active={editor.isActive({ textAlign: "left" })} onClick={() => editor.chain().focus().setTextAlign("left").run()}>
        <AlignLeft className={icon} />
      </ToolButton>
      <ToolButton label="Align center" disabled={disabled} active={editor.isActive({ textAlign: "center" })} onClick={() => editor.chain().focus().setTextAlign("center").run()}>
        <AlignCenter className={icon} />
      </ToolButton>
      <ToolButton label="Align right" disabled={disabled} active={editor.isActive({ textAlign: "right" })} onClick={() => editor.chain().focus().setTextAlign("right").run()}>
        <AlignRight className={icon} />
      </ToolButton>

      <Divider />

      <ToolButton
        label="Link"
        disabled={disabled}
        active={editor.isActive("link") || panel === "link"}
        onClick={() => togglePanel(panel === "link" ? null : "link")}
      >
        <LinkIcon className={icon} />
      </ToolButton>
      {editor.isActive("link") && (
        <ToolButton
          label="Remove link"
          disabled={disabled}
          onClick={() => editor.chain().focus().extendMarkRange("link").unsetLink().run()}
        >
          <Link2Off className={icon} />
        </ToolButton>
      )}
      <ToolButton
        label="Insert image"
        disabled={disabled || uploading}
        active={panel === "image"}
        onClick={() => togglePanel(panel === "image" ? null : "image")}
      >
        {uploading ? <Loader2 className={`${icon} animate-spin`} /> : <ImagePlus className={icon} />}
      </ToolButton>
      <ToolButton
        label="Insert YouTube video"
        disabled={disabled}
        active={panel === "video" || editor.isActive("youtube")}
        onClick={() => togglePanel(panel === "video" ? null : "video")}
      >
        <Video className={icon} />
      </ToolButton>
    </div>
  );
}

/* ───────── helpers ───────── */

function normalizeUrl(raw: string): string | null {
  const value = raw.trim();
  if (!value) return null;
  if (/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(value)) return value;
  return `https://${value}`;
}

/** Extracts the 11-char video id from any common YouTube URL. */
function getYoutubeId(raw: string): string | null {
  const value = raw.trim();
  if (!value) return null;

  const match = value.match(
    /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/|v\/)|youtu\.be\/|youtube-nocookie\.com\/embed\/)([A-Za-z0-9_-]{11})/i,
  );

  return match?.[1] ?? null;
}

const PANEL_PLACEHOLDER: Record<Exclude<Panel, null>, string> = {
  link: "https://example.com",
  image: "Paste image URL (ends with .jpg, .png, .webp)",
  video: "Paste YouTube URL (youtube.com/watch?v=… or youtu.be/…)",
};

/* ───────── editor ───────── */

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Start writing your article…",
  disabled = false,
  error,
  minHeight = 360,
  onImageUpload,
}: RichTextEditorProps) {
  const [panel, setPanel] = useState<Panel>(null);
  const [urlInput, setUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    immediatelyRender: false, // required for Next.js SSR
    editable: !disabled,
    content: value,
    extensions: [
      StarterKit.configure({ heading: { levels: [1, 2, 3] } }),
      Underline,
      Link.configure({
        openOnClick: false,
        autolink: true,
        HTMLAttributes: { rel: "noopener noreferrer nofollow", target: "_blank" },
      }),
      Image.configure({ HTMLAttributes: { class: "rte-image" } }),
      Youtube.configure({
        nocookie: true,
        controls: true,
        modestBranding: true,
        allowFullscreen: true,
        width: 640,
        height: 360,
        HTMLAttributes: { class: "rte-video" },
      }),
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Placeholder.configure({ placeholder }),
    ],
    editorProps: {
      attributes: {
        class: "rte-content focus:outline-none",
        style: `min-height:${minHeight}px`,
        "aria-label": "Article content",
      },
    },
    onUpdate: ({ editor }) => {
      // Empty editor -> "" (so required validation works)
      onChange(editor.isEmpty ? "" : editor.getHTML());
    },
  });

  /* Keep the editor in sync when `value` changes from outside
     (e.g. form.reset() after the post loads in edit mode). */
  useEffect(() => {
    if (!editor) return;

    const current = editor.isEmpty ? "" : editor.getHTML();
    if ((value ?? "") === current) return;

    editor.commands.setContent(value ?? "", false);
  }, [value, editor]);

  /* Sync disabled state */
  useEffect(() => {
    if (!editor) return;
    if (editor.isEditable === disabled) editor.setEditable(!disabled);
  }, [disabled, editor]);

  /* ---- link ---- */

  const applyLink = useCallback(() => {
    if (!editor) return;
    const url = normalizeUrl(urlInput);
    if (!url) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
    } else {
      editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
    }
    setPanel(null);
    setUrlInput("");
  }, [editor, urlInput]);

  /* ---- image (URL is verified to be a real image first) ---- */

  const insertImageUrl = useCallback(() => {
    if (!editor) return;
    const url = normalizeUrl(urlInput);
    if (!url) return;

    const probe = new window.Image();

    probe.onload = () => {
      editor.chain().focus().setImage({ src: url }).run();
      setPanel(null);
      setUrlInput("");
    };

    probe.onerror = () => {
      toast.error(
        "This link is not a valid image. Use a direct image URL (ending in .jpg, .png, .webp).",
      );
    };

    probe.src = url;
  }, [editor, urlInput]);

  /* ---- video (YouTube) ---- */

  const insertVideo = useCallback(() => {
    if (!editor) return;

    const id = getYoutubeId(urlInput);
    if (!id) {
      toast.error("Please paste a valid YouTube link.");
      return;
    }

    editor
      .chain()
      .focus()
      .setYoutubeVideo({ src: `https://www.youtube.com/watch?v=${id}` })
      .run();

    setPanel(null);
    setUrlInput("");
  }, [editor, urlInput]);

  const submitPanel = () => {
    if (panel === "link") applyLink();
    else if (panel === "image") insertImageUrl();
    else if (panel === "video") insertVideo();
  };

  const handleFile = async (file?: File) => {
    if (!file || !editor || !onImageUpload) return;

    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be smaller than 5 MB.");
      return;
    }

    try {
      setUploading(true);
      const url = await onImageUpload(file);
      editor.chain().focus().setImage({ src: url, alt: file.name }).run();
      setPanel(null);
    } catch {
      toast.error("Image upload failed. Please try again.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const togglePanel = (next: Panel) => {
    if (next === "link" && editor) {
      setUrlInput(editor.getAttributes("link").href ?? "");
    } else {
      setUrlInput("");
    }
    setPanel(next);
  };

  if (!editor) {
    return <div className="ui-skeleton" style={{ height: minHeight + 48 }} aria-busy="true" />;
  }

  const wordCount = editor.getText().trim().split(/\s+/).filter(Boolean).length;

  return (
    <div>
      <div
        className={[
          "overflow-hidden rounded-xl border bg-background shadow-sm transition-shadow",
          "focus-within:ring-2 focus-within:ring-ring/30",
          error ? "border-destructive" : "border-input",
          disabled ? "opacity-70" : "",
        ].join(" ")}
      >
        <Toolbar
          editor={editor}
          disabled={disabled}
          uploading={uploading}
          panel={panel}
          togglePanel={togglePanel}
        />

        {/* Link / image / video inline panel */}
        {panel && (
          <div className="flex flex-wrap items-center gap-2 border-b bg-muted/20 px-3 py-2">
            <input
              autoFocus
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  submitPanel();
                }
                if (e.key === "Escape") setPanel(null);
              }}
              placeholder={PANEL_PLACEHOLDER[panel]}
              className="ui-input h-9 min-w-[200px] flex-1"
              aria-label={
                panel === "link" ? "Link URL" : panel === "image" ? "Image URL" : "YouTube URL"
              }
            />

            <button
              type="button"
              onClick={submitPanel}
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-primary px-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              <Check className="h-4 w-4" />
              {panel === "link" ? "Apply" : "Insert"}
            </button>

            {panel === "image" && onImageUpload && (
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={uploading}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border bg-background px-3 text-sm font-medium hover:bg-muted disabled:opacity-50"
              >
                {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
                Upload from device
              </button>
            )}

            <button
              type="button"
              onClick={() => setPanel(null)}
              aria-label="Close"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md text-muted-foreground hover:bg-muted"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => void handleFile(e.target.files?.[0])}
        />

        <div className="px-5 py-4">
          <EditorContent editor={editor} />
        </div>

        <div className="flex items-center justify-between border-t bg-muted/30 px-4 py-1.5 text-xs text-muted-foreground">
          <span>{wordCount} words</span>
          <span>{editor.getText().length} characters</span>
        </div>
      </div>

      {error && (
        <p role="alert" className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

export default RichTextEditor;