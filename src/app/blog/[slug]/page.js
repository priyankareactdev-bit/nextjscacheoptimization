import { posts } from "@/lib/posts";
import Image from "next/image";
import { notFound } from "next/navigation";

export const revalidate = 10;

// Required for static generation
export async function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

// Dynamic page component (IMPORTANT: async)
export default async function BlogPost({ params }) {
  const { slug } = await params;

  const post = posts.find((p) => p.slug === slug);

  if (!post) return notFound();

  return (
    <article>
      <h1 className="text-3xl font-bold">{post.title}</h1>

      <Image
        src={post.image}
        width={600}
        height={400}
        alt={post.title}
        className="mt-4 rounded-lg"
      />

      <p className="mt-4">{post.content}</p>
    </article>
  );
}
