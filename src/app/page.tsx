'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Home() {
  const [stats, setStats] = useState({
    subscribers: 0,
    blogPosts: 0,
    activeSubscribers: 0,
    publishedPosts: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);

    const { count: subscribersCount } = await supabase
      .from('subscribers')
      .select('*', { count: 'exact', head: true });

    const { count: activeCount } = await supabase
      .from('subscribers')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'active');

    const { count: blogPostsCount } = await supabase
      .from('blog_posts')
      .select('*', { count: 'exact', head: true });

    const { count: publishedCount } = await supabase
      .from('blog_posts')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'published');

    setStats({
      subscribers: subscribersCount || 0,
      blogPosts: blogPostsCount || 0,
      activeSubscribers: activeCount || 0,
      publishedPosts: publishedCount || 0,
    });

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl shadow-sm">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Admin Panel
                </h1>
                <p className="text-xs text-muted-foreground">Content Management</p>
              </div>
            </div>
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
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <main className="container mx-auto py-10 px-6">
        <div className="space-y-10">
          {/* Header */}
          <div className="space-y-2">
            <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Dashboard Overview
            </h2>
            <p className="text-lg text-muted-foreground">
              Monitor your content and subscriber metrics at a glance
            </p>
          </div>

          {/* Stats Cards */}
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="animate-pulse space-y-4 w-full max-w-4xl">
                <div className="grid grid-cols-4 gap-6">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-32 bg-gray-200 dark:bg-gray-800 rounded-2xl" />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="border-0 shadow-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:shadow-2xl transition-all hover:scale-105">
                <CardHeader className="pb-3">
                  <CardDescription className="text-blue-100">Total Subscribers</CardDescription>
                  <CardTitle className="text-5xl font-bold">{stats.subscribers}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                    <p className="text-sm text-blue-100">
                      {stats.activeSubscribers} active
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl bg-gradient-to-br from-purple-500 to-purple-600 text-white hover:shadow-2xl transition-all hover:scale-105">
                <CardHeader className="pb-3">
                  <CardDescription className="text-purple-100">Total Blog Posts</CardDescription>
                  <CardTitle className="text-5xl font-bold">{stats.blogPosts}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-300 animate-pulse" />
                    <p className="text-sm text-purple-100">
                      {stats.publishedPosts} published
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl bg-gradient-to-br from-pink-500 to-pink-600 text-white hover:shadow-2xl transition-all hover:scale-105">
                <CardHeader className="pb-3">
                  <CardDescription className="text-pink-100">Active Subscribers</CardDescription>
                  <CardTitle className="text-5xl font-bold">{stats.activeSubscribers}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-pink-100">
                    {stats.subscribers > 0
                      ? Math.round((stats.activeSubscribers / stats.subscribers) * 100)
                      : 0}% engagement rate
                  </p>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-white hover:shadow-2xl transition-all hover:scale-105">
                <CardHeader className="pb-3">
                  <CardDescription className="text-indigo-100">Published Posts</CardDescription>
                  <CardTitle className="text-5xl font-bold">{stats.publishedPosts}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-indigo-100">
                    {stats.blogPosts - stats.publishedPosts} in drafts
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-all bg-white dark:bg-gray-900">
              <CardHeader className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg">
                  <span className="text-2xl">👥</span>
                </div>
                <CardTitle className="text-2xl">Manage Subscribers</CardTitle>
                <CardDescription className="text-base">
                  View, update, and manage your subscriber database
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/subscribers">
                  <Button className="w-full h-12 text-base font-semibold bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg">
                    Open Subscribers →
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-all bg-white dark:bg-gray-900">
              <CardHeader className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg">
                  <span className="text-2xl">📝</span>
                </div>
                <CardTitle className="text-2xl">Manage Blog Posts</CardTitle>
                <CardDescription className="text-base">
                  Create, edit, and publish your blog content
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/blog-posts">
                  <Button className="w-full h-12 text-base font-semibold bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg">
                    Open Blog Posts →
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>

          {/* Info Card */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <span>💡</span> Quick Tips
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0 text-white font-bold">
                  1
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">Subscribers Management</p>
                  <p className="text-sm text-muted-foreground">
                    View all email subscribers, update their status, and manage your audience effectively
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-purple-500 flex items-center justify-center flex-shrink-0 text-white font-bold">
                  2
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-gray-100">Blog Posts Management</p>
                  <p className="text-sm text-muted-foreground">
                    Create engaging content, edit existing posts, and manage your blog with full CRUD operations
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
