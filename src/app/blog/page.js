import Link from "next/link";
import { posts } from "@/lib/posts";

export const revalidate = 10;

export default function BlogPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Blog Posts</h1>

      <ul className="mt-4 space-y-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="text-blue-500">
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
