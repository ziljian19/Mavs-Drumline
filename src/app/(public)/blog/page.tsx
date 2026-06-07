import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import Link from "next/link";

export const metadata = { title: "Blog" };

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });

  return (
    <div className="pt-24 pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">News & Updates</p>
          <h1 className="mt-3 font-display text-6xl text-white">BLOG</h1>
        </div>

        <div className="mt-16 space-y-8">
          {posts.length === 0 && <p className="text-center text-gray-500">No posts yet. Check back soon!</p>}
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group flex gap-6 rounded-xl border border-white/10 bg-white/5 overflow-hidden transition hover:border-blue-500/40"
            >
              {post.coverImage && (
                <div className="w-48 shrink-0 overflow-hidden bg-gray-800 hidden sm:block">
                  <img src={post.coverImage} alt={post.title} className="h-full w-full object-cover" />
                </div>
              )}
              <div className="p-6">
                <p className="text-xs text-gray-500">
                  {post.publishedAt ? formatDate(post.publishedAt) : ""}
                </p>
                <h2 className="mt-2 text-xl font-semibold text-white group-hover:text-blue-300">{post.title}</h2>
                {post.excerpt && <p className="mt-2 text-sm text-gray-400 line-clamp-3">{post.excerpt}</p>}
                {post.tags.length > 0 && (
                  <div className="mt-3 flex gap-2 flex-wrap">
                    {(post.tags as string[]).map((tag: string) => (
                      <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-blue-900/30 text-blue-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
