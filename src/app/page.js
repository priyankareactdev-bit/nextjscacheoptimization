import Link from "next/link";

export default function Home() {
  return (
    <main>
      <h1 className="text-3xl font-bold">Next.js Optimization Blog</h1>

      <Link href="/blog" className="text-blue-500 underline">
        Visit Blog →
      </Link>
    </main>
  );
}
