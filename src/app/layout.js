export const metadata = {
  title: "Next.js Blog Optimization",
  description: "Learn ISR, SEO metadata and Image optimization",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="p-6">{children}</body>
    </html>
  );
}
