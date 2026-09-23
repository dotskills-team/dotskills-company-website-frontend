
import Image from "next/image";

import type { ContentBlock } from "@/types/blog";
import { slugifyHeading } from "@/lib/blog";

interface CodeBlockProps {
  code: string;
  language?: string | undefined;
}

function CodeBlock({
  code,
  language,
}: CodeBlockProps) {
  return (
    <div className="my-8 overflow-hidden rounded-2xl bg-primary">
      {language && (
        <div className="border-b border-white/10 px-5 py-2.5 text-xs font-medium uppercase tracking-wide text-primary-foreground/40">
          {language}
        </div>
      )}

      <pre className="overflow-x-auto p-5 text-[13px] leading-relaxed text-secondary/90">
        <code>{code}</code>
      </pre>
    </div>
  );
}

interface ArticleContentProps {
  content: ContentBlock[];
}

export default function ArticleContent({
  content,
}: ArticleContentProps) {
  let paragraphIndex = 0;

  return (
    <div className="text-[17px] leading-[1.8] text-foreground/85">
      {content.map((block, index) => {
        switch (block.type) {
          case "paragraph": {
            const isFirst = paragraphIndex === 0;

            paragraphIndex += 1;

            return (
              <p
                key={index}
                className={
                  isFirst
                    ? "mb-6 first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:font-black first-letter:leading-[0.85] first-letter:text-secondary"
                    : "mb-6"
                }
              >
                {block.text}
              </p>
            );
          }

          case "heading": {
            const id = slugifyHeading(block.text);
            const Tag =
              block.level === 3 ? "h3" : "h2";

            return (
              <Tag
                key={index}
                id={id}
                className={`scroll-mt-28 font-black tracking-[-0.01em] text-foreground ${
                  block.level === 3
                    ? "mb-4 mt-10 text-xl"
                    : "mb-5 mt-14 text-2xl md:text-[28px]"
                }`}
              >
                {block.text}
              </Tag>
            );
          }

          case "quote":
            return (
              <blockquote
                key={index}
                className="my-8 border-l-2 border-secondary pl-6 text-xl font-semibold leading-snug text-foreground"
              >
                &ldquo;{block.text}&rdquo;

                {block.cite && (
                  <cite className="mt-3 block text-sm font-normal not-italic text-muted-foreground">
                    — {block.cite}
                  </cite>
                )}
              </blockquote>
            );

          case "code":
            return (
              <CodeBlock
                key={index}
                code={block.code}
                {...(block.language
                  ? { language: block.language }
                  : {})}
              />
            );

          case "list": {
            const ListTag = block.ordered
              ? "ol"
              : "ul";

            return (
              <ListTag
                key={index}
                className={`mb-6 ml-1 space-y-2.5 ${
                  block.ordered
                    ? "list-decimal pl-5"
                    : "list-none"
                }`}
              >
                {block.items.map(
                  (item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className={
                        block.ordered
                          ? ""
                          : "relative pl-6"
                      }
                    >
                      {!block.ordered && (
                        <span className="absolute left-0 top-[0.65em] h-1.5 w-1.5 rounded-full bg-secondary" />
                      )}

                      {item}
                    </li>
                  ),
                )}
              </ListTag>
            );
          }

          case "image":
            return (
              <figure
                key={index}
                className="my-8"
              >
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl">
                  <Image
                    src={block.src}
                    alt={block.alt}
                    fill
                    sizes="68ch"
                    className="object-cover"
                  />
                </div>

                {block.caption && (
                  <figcaption className="mt-3 text-center text-sm text-muted-foreground">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}

