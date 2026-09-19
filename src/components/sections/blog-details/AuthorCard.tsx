import type { BlogAuthor } from "@/types/blog";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function AuthorCard({ author }: { author: BlogAuthor }) {
  return (
    <div className="flex flex-col items-start gap-5 rounded-[24px] border border-border bg-card p-7 sm:flex-row sm:items-center">
      <Avatar size="lg" className="size-16">
        <AvatarFallback className="bg-secondary/10 text-lg font-semibold text-secondary">
          {author.initials}
        </AvatarFallback>
      </Avatar>
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
          Written by
        </p>
        <p className="mt-1 text-lg font-bold text-foreground">{author.name}</p>
        <p className="text-sm text-muted-foreground">{author.role}</p>
        <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
          {author.bio}
        </p>
      </div>
    </div>
  );
}
