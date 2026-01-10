'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { BlogPost } from '@/types/database';
import { Navigation } from '@/components/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { format } from 'date-fns';

export default function BlogPostsPage() {
    const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingPost, setEditingPost] = useState<BlogPost | null>(null);
    const [viewingPost, setViewingPost] = useState<BlogPost | null>(null);
    const [deleteConfirm, setDeleteConfirm] = useState<BlogPost | null>(null);
    const [isCreating, setIsCreating] = useState(false);
    const [formData, setFormData] = useState({
        id: '',
        title: '',
        excerpt: '',
        content: '',
        author: '',
        author_bio: '',
        author_image: '',
        status: 'published',
        tags: '',
        category: '',
        read_time: '',
        related_topics: '',
        key_takeaways: '',
    });

    useEffect(() => {
        fetchBlogPosts();
    }, []);

    const fetchBlogPosts = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('blog_posts')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            console.error('Error fetching blog posts:', error);
            alert('❌ Failed to fetch blog posts: ' + error.message);
        } else {
            setBlogPosts(data || []);
        }
        setLoading(false);
    };

    const resetForm = () => {
        setFormData({
            id: '',
            title: '',
            excerpt: '',
            content: '',
            author: '',
            author_bio: '',
            author_image: '',
            status: 'published',
            tags: '',
            category: '',
            read_time: '',
            related_topics: '',
            key_takeaways: '',
        });
    };

    const handleCreate = () => {
        resetForm();
        setIsCreating(true);
    };

    const handleEdit = (post: BlogPost) => {
        setFormData({
            id: post.id,
            title: post.title,
            excerpt: post.excerpt,
            content: post.content,
            author: post.author,
            author_bio: post.author_bio || '',
            author_image: post.author_image || '',
            status: post.status,
            tags: Array.isArray(post.tags) ? post.tags.join(', ') : '',
            category: post.category || '',
            read_time: post.read_time || '',
            related_topics: Array.isArray(post.related_topics) ? post.related_topics.join(', ') : '',
            key_takeaways: Array.isArray(post.key_takeaways) ? post.key_takeaways.join(', ') : '',
        });
        setEditingPost(post);
    };

    const handleSubmit = async () => {
        if (!formData.title || !formData.excerpt || !formData.content || !formData.author) {
            alert('❌ Please fill in all required fields (Title, Excerpt, Content, Author)');
            return;
        }

        const postData = {
            id: formData.id || `post-${Date.now()}`,
            title: formData.title,
            excerpt: formData.excerpt,
            content: formData.content,
            author: formData.author,
            author_bio: formData.author_bio || null,
            author_image: formData.author_image || null,
            status: formData.status,
            tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
            category: formData.category || null,
            read_time: formData.read_time || null,
            related_topics: formData.related_topics.split(',').map(t => t.trim()).filter(Boolean),
            key_takeaways: formData.key_takeaways.split(',').map(t => t.trim()).filter(Boolean),
            views: '0',
            likes: 0,
            comments: 0,
            published_at: new Date().toISOString(),
        };

        if (isCreating) {
            const { error } = await supabase.from('blog_posts').insert([postData]);
            if (error) {
                console.error('Error creating blog post:', error);
                alert('❌ Failed to create blog post: ' + error.message);
            } else {
                alert('✅ Blog post created successfully!');
                setIsCreating(false);
                resetForm();
                fetchBlogPosts();
            }
        } else if (editingPost) {
            const { error } = await supabase
                .from('blog_posts')
                .update(postData)
                .eq('id', editingPost.id);

            if (error) {
                console.error('Error updating blog post:', error);
                alert('❌ Failed to update blog post: ' + error.message);
            } else {
                alert('✅ Blog post updated successfully!');
                setEditingPost(null);
                resetForm();
                fetchBlogPosts();
            }
        }
    };

    const handleDelete = async () => {
        if (!deleteConfirm) return;

        const { error } = await supabase
            .from('blog_posts')
            .delete()
            .eq('id', deleteConfirm.id);

        if (error) {
            console.error('Error deleting blog post:', error);
            alert('❌ Failed to delete blog post: ' + error.message);
        } else {
            alert('✅ Blog post deleted successfully!');
            setDeleteConfirm(null);
            fetchBlogPosts();
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
            <Navigation />

            <main className="container mx-auto py-10 px-6">
                <div className="space-y-6">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                        <div className="space-y-2">
                            <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                📝 Blog Posts Management
                            </h2>
                            <p className="text-lg text-muted-foreground">
                                Create and manage your blog content • Total: <span className="font-semibold text-purple-600">{blogPosts.length}</span> posts
                            </p>
                        </div>
                        <Button
                            onClick={handleCreate}
                            className="h-12 px-6 text-base font-semibold bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 shadow-lg"
                        >
                            ➕ Create New Post
                        </Button>
                    </div>

                    {/* Main Card */}
                    <Card className="border-0 shadow-xl bg-white dark:bg-gray-900">
                        <CardHeader className="border-b bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-800">
                            <CardTitle className="text-2xl flex items-center gap-2">
                                <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-xl">
                                    📰
                                </span>
                                Blog Posts Library
                            </CardTitle>
                            <CardDescription className="text-base">
                                View, edit, and manage all your blog posts
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            {loading ? (
                                <div className="flex flex-col items-center justify-center py-20">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
                                    <p className="text-muted-foreground">Loading blog posts...</p>
                                </div>
                            ) : blogPosts.length === 0 ? (
                                <div className="text-center py-20">
                                    <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
                                        <span className="text-4xl">📝</span>
                                    </div>
                                    <p className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">No blog posts yet</p>
                                    <p className="text-muted-foreground mb-4">Create your first blog post to get started</p>
                                    <Button onClick={handleCreate} className="bg-gradient-to-r from-purple-600 to-purple-700">
                                        Create First Post
                                    </Button>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <Table>
                                        <TableHeader>
                                            <TableRow className="bg-gray-50 dark:bg-gray-800/50">
                                                <TableHead className="font-semibold">Title</TableHead>
                                                <TableHead className="font-semibold">Author</TableHead>
                                                <TableHead className="font-semibold">Status</TableHead>
                                                <TableHead className="font-semibold">Category</TableHead>
                                                <TableHead className="font-semibold">Views</TableHead>
                                                <TableHead className="font-semibold">Published</TableHead>
                                                <TableHead className="text-right font-semibold">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {blogPosts.map((post) => (
                                                <TableRow key={post.id} className="hover:bg-purple-50/50 dark:hover:bg-gray-800/50 transition-colors">
                                                    <TableCell className="font-medium max-w-xs truncate">{post.title}</TableCell>
                                                    <TableCell>{post.author}</TableCell>
                                                    <TableCell>
                                                        <span
                                                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${post.status === 'published'
                                                                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                                                                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-gray-900'
                                                                }`}
                                                        >
                                                            {post.status === 'published' ? '✓ ' : '📝 '}
                                                            {post.status.charAt(0).toUpperCase() + post.status.slice(1)}
                                                        </span>
                                                    </TableCell>
                                                    <TableCell>
                                                        <span className="inline-flex items-center gap-1 text-sm">
                                                            <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                                                            {post.category || 'N/A'}
                                                        </span>
                                                    </TableCell>
                                                    <TableCell className="text-sm">{post.views}</TableCell>
                                                    <TableCell className="text-sm text-muted-foreground">
                                                        {format(new Date(post.published_at), 'PP')}
                                                    </TableCell>
                                                    <TableCell className="text-right space-x-2">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => setViewingPost(post)}
                                                            className="hover:bg-blue-50 hover:text-blue-700"
                                                        >
                                                            👁️ View
                                                        </Button>
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() => handleEdit(post)}
                                                            className="hover:bg-purple-50 hover:text-purple-700 hover:border-purple-300"
                                                        >
                                                            ✏️ Edit
                                                        </Button>
                                                        <Button
                                                            variant="destructive"
                                                            size="sm"
                                                            onClick={() => setDeleteConfirm(post)}
                                                            className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
                                                        >
                                                            🗑️ Delete
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </main>

            {/* Create/Edit Dialog */}
            <Dialog open={isCreating || !!editingPost} onOpenChange={() => { setIsCreating(false); setEditingPost(null); resetForm(); }}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="text-2xl flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-sm">
                                {isCreating ? '➕' : '✏️'}
                            </span>
                            {isCreating ? 'Create New Blog Post' : 'Edit Blog Post'}
                        </DialogTitle>
                        <DialogDescription className="text-base">
                            {isCreating ? 'Fill in the details to create a new blog post' : 'Update the blog post information'}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2 col-span-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Post ID</label>
                                <Input
                                    value={formData.id}
                                    onChange={(e) => setFormData({ ...formData, id: e.target.value })}
                                    placeholder="post-unique-id (auto-generated if empty)"
                                    className="h-11"
                                    disabled={!!editingPost}
                                />
                            </div>
                            <div className="space-y-2 col-span-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Title *</label>
                                <Input
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    placeholder="Blog post title"
                                    className="h-11"
                                />
                            </div>
                            <div className="space-y-2 col-span-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Excerpt *</label>
                                <Textarea
                                    value={formData.excerpt}
                                    onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                                    placeholder="Brief summary of the post"
                                    rows={2}
                                />
                            </div>
                            <div className="space-y-2 col-span-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Content *</label>
                                <Textarea
                                    value={formData.content}
                                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                    placeholder="Full blog post content (supports markdown)"
                                    rows={8}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Author *</label>
                                <Input
                                    value={formData.author}
                                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                                    placeholder="Author name"
                                    className="h-11"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Author Bio</label>
                                <Input
                                    value={formData.author_bio}
                                    onChange={(e) => setFormData({ ...formData, author_bio: e.target.value })}
                                    placeholder="Author biography"
                                    className="h-11"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Author Image URL</label>
                                <Input
                                    value={formData.author_image}
                                    onChange={(e) => setFormData({ ...formData, author_image: e.target.value })}
                                    placeholder="https://example.com/image.jpg"
                                    className="h-11"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Status</label>
                                <select
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                                >
                                    <option value="published">✓ Published</option>
                                    <option value="draft">📝 Draft</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Category</label>
                                <Input
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    placeholder="Technology, Health, etc."
                                    className="h-11"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Read Time</label>
                                <Input
                                    value={formData.read_time}
                                    onChange={(e) => setFormData({ ...formData, read_time: e.target.value })}
                                    placeholder="5 min read"
                                    className="h-11"
                                />
                            </div>
                            <div className="space-y-2 col-span-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Tags (comma-separated)</label>
                                <Input
                                    value={formData.tags}
                                    onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                    placeholder="AI, Technology, Innovation"
                                    className="h-11"
                                />
                            </div>
                            <div className="space-y-2 col-span-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Related Topics (comma-separated)</label>
                                <Input
                                    value={formData.related_topics}
                                    onChange={(e) => setFormData({ ...formData, related_topics: e.target.value })}
                                    placeholder="Machine Learning, Data Science"
                                    className="h-11"
                                />
                            </div>
                            <div className="space-y-2 col-span-2">
                                <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Key Takeaways (comma-separated)</label>
                                <Textarea
                                    value={formData.key_takeaways}
                                    onChange={(e) => setFormData({ ...formData, key_takeaways: e.target.value })}
                                    placeholder="Key point 1, Key point 2, Key point 3"
                                    rows={3}
                                />
                            </div>
                        </div>
                    </div>
                    <DialogFooter className="gap-2">
                        <Button variant="outline" onClick={() => { setIsCreating(false); setEditingPost(null); resetForm(); }} className="h-11">
                            Cancel
                        </Button>
                        <Button onClick={handleSubmit} className="h-11 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800">
                            💾 {isCreating ? 'Create Post' : 'Save Changes'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* View Dialog */}
            <Dialog open={!!viewingPost} onOpenChange={() => setViewingPost(null)}>
                <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle className="text-2xl">{viewingPost?.title}</DialogTitle>
                        <DialogDescription className="text-base">
                            By {viewingPost?.author} • {viewingPost && format(new Date(viewingPost.published_at), 'PPP')}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div>
                            <h4 className="font-semibold mb-2">Excerpt</h4>
                            <p className="text-sm text-muted-foreground">{viewingPost?.excerpt}</p>
                        </div>
                        <div>
                            <h4 className="font-semibold mb-2">Content</h4>
                            <div className="text-sm whitespace-pre-wrap bg-muted p-4 rounded-md max-h-96 overflow-y-auto">
                                {viewingPost?.content}
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <h4 className="font-semibold mb-2">Details</h4>
                                <dl className="text-sm space-y-1">
                                    <div><dt className="inline font-medium">Status:</dt> <dd className="inline">{viewingPost?.status}</dd></div>
                                    <div><dt className="inline font-medium">Category:</dt> <dd className="inline">{viewingPost?.category || 'N/A'}</dd></div>
                                    <div><dt className="inline font-medium">Read Time:</dt> <dd className="inline">{viewingPost?.read_time || 'N/A'}</dd></div>
                                    <div><dt className="inline font-medium">Views:</dt> <dd className="inline">{viewingPost?.views}</dd></div>
                                    <div><dt className="inline font-medium">Likes:</dt> <dd className="inline">{viewingPost?.likes}</dd></div>
                                </dl>
                            </div>
                            <div>
                                <h4 className="font-semibold mb-2">Tags</h4>
                                <div className="flex flex-wrap gap-2">
                                    {viewingPost?.tags && Array.isArray(viewingPost.tags) && viewingPost.tags.map((tag, i) => (
                                        <span key={i} className="bg-primary/10 text-primary px-2 py-1 rounded text-xs">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        {viewingPost?.key_takeaways && Array.isArray(viewingPost.key_takeaways) && viewingPost.key_takeaways.length > 0 && (
                            <div>
                                <h4 className="font-semibold mb-2">Key Takeaways</h4>
                                <ul className="list-disc list-inside text-sm space-y-1">
                                    {viewingPost.key_takeaways.map((takeaway, i) => (
                                        <li key={i}>{takeaway}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                    <DialogFooter>
                        <Button onClick={() => setViewingPost(null)} className="h-11">Close</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Confirmation Dialog */}
            <Dialog open={!!deleteConfirm} onOpenChange={() => setDeleteConfirm(null)}>
                <DialogContent className="sm:max-w-[450px]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl flex items-center gap-2 text-red-600">
                            <span className="w-8 h-8 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-xl">
                                ⚠️
                            </span>
                            Confirm Deletion
                        </DialogTitle>
                        <DialogDescription className="text-base pt-2">
                            Are you sure you want to delete the blog post{' '}
                            <strong className="text-gray-900 dark:text-gray-100">{deleteConfirm?.title}</strong>?
                            <br />
                            <span className="text-red-600 dark:text-red-400 font-medium">This action cannot be undone.</span>
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter className="gap-2 pt-4">
                        <Button variant="outline" onClick={() => setDeleteConfirm(null)} className="h-11">
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleDelete}
                            className="h-11 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
                        >
                            🗑️ Delete Post
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
