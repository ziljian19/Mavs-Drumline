import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

async function getLatestPosts() {
  try {
    return await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { publishedAt: "desc" },
      take: 3,
    });
  } catch {
    return [];
  }
}

export async function BlogPreview() {
  const posts = await getLatestPosts();

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-400">Latest</p>
            <h2 className="mt-3 font-display text-5xl text-white">FROM THE BLOG</h2>
          </div>
          <Link href="/blog" className="hidden text-sm text-gray-400 hover:text-white sm:block">
            All posts →
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="mt-12 text-center text-gray-500">No posts yet. Check back soon!</p>
        ) : (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-xl border border-white/10 bg-white/5 overflow-hidden transition hover:border-blue-500/40"
              >
                {post.coverImage && (
                  <div className="aspect-video w-full overflow-hidden bg-gray-800">
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-gray-500">
                    {post.publishedAt ? formatDate(post.publishedAt) : ""}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-white group-hover:text-blue-300">
                    {post.title}
                  </h3>
                  {post.excerpt && (
                    <p className="mt-2 text-sm text-gray-500 line-clamp-3">{post.excerpt}</p>
                  )}
                  <p className="mt-auto pt-4 text-sm font-medium text-blue-400">Read more →</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
