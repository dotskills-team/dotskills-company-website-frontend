import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/types/blog';

export function BlogCard({ post }: { post: BlogPost }) {
  const published = new Date(post.publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
      <Link href={`/blog/${post.slug}`} className="relative aspect-video overflow-hidden">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
            {post.category}
          </span>
          <span className="text-xs text-neutral-500">{published}</span>
        </div>

        <Link href={`/blog/${post.slug}`}>
          <h3 className="line-clamp-2 text-lg font-semibold text-neutral-900 transition-colors group-hover:text-blue-600 dark:text-neutral-100">
            {post.title}
          </h3>
        </Link>

        <p className="line-clamp-3 text-sm text-neutral-600 dark:text-neutral-400">
          {post.excerpt}
        </p>

        <div className="mt-auto flex items-center gap-3 pt-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-900 text-xs font-semibold text-white dark:bg-neutral-100 dark:text-neutral-900">
            {post.author.initials}
          </div>
          <div className="text-xs">
            <p className="font-medium text-neutral-900 dark:text-neutral-100">
              {post.author.name}
            </p>
            <p className="text-neutral-500">{post.author.role}</p>
          </div>
        </div>
      </div>
    </article>
  );
}