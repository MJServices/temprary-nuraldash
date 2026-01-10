import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Navigation() {
  return (
    <nav className="sticky top-0 z-50 border-b bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Admin Panel
              </h1>
              <p className="text-xs text-muted-foreground">
                Content Management
              </p>
            </div>
          </Link>
          <div className="flex gap-2">
            <Link href="/">
              <Button variant="ghost" className="font-medium">
                📊 Dashboard
              </Button>
            </Link>
            <Link href="/subscribers">
              <Button variant="ghost" className="font-medium">
                👥 Subscribers
              </Button>
            </Link>
            <Link href="/blog-posts">
              <Button variant="ghost" className="font-medium">
                📝 Blog Posts
              </Button>
            </Link>
            <Link href="/landing-content">
              <Button variant="ghost" className="font-medium">
                🎨 Landing Content
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
