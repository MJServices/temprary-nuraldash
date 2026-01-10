'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Subscriber } from '@/types/database';
import { Navigation } from '@/components/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { format } from 'date-fns';

export default function SubscribersPage() {
    const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
    const [loading, setLoading] = useState(true);
    const [editingSubscriber, setEditingSubscriber] = useState<Subscriber | null>(null);
    const [deleteConfirm, setDeleteConfirm] = useState<Subscriber | null>(null);
    const [editForm, setEditForm] = useState({ email: '', status: '', source: '' });

    useEffect(() => {
        fetchSubscribers();
    }, []);

    const fetchSubscribers = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('subscribers')
            .select('*')
            .order('subscribed_at', { ascending: false });

        if (error) {
            console.error('Error fetching subscribers:', error);
            alert('Failed to fetch subscribers');
        } else {
            setSubscribers(data || []);
        }
        setLoading(false);
    };

    const handleEdit = (subscriber: Subscriber) => {
        setEditingSubscriber(subscriber);
        setEditForm({
            email: subscriber.email,
            status: subscriber.status,
            source: subscriber.source,
        });
    };

    const handleUpdate = async () => {
        if (!editingSubscriber) return;

        const { error } = await supabase
            .from('subscribers')
            .update({
                email: editForm.email,
                status: editForm.status,
                source: editForm.source,
            })
            .eq('id', editingSubscriber.id);

        if (error) {
            console.error('Error updating subscriber:', error);
            alert('Failed to update subscriber');
        } else {
            alert('✅ Subscriber updated successfully!');
            setEditingSubscriber(null);
            fetchSubscribers();
        }
    };

    const handleDelete = async () => {
        if (!deleteConfirm) return;

        const { error } = await supabase
            .from('subscribers')
            .delete()
            .eq('id', deleteConfirm.id);

        if (error) {
            console.error('Error deleting subscriber:', error);
            alert('Failed to delete subscriber');
        } else {
            alert('✅ Subscriber deleted successfully!');
            setDeleteConfirm(null);
            fetchSubscribers();
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
            <Navigation />

            <main className="container mx-auto py-10 px-6">
                <div className="space-y-6">
                    {/* Header */}
                    <div className="space-y-2">
                        <h2 className="text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                            👥 Subscribers Management
                        </h2>
                        <p className="text-lg text-muted-foreground">
                            Manage your subscriber database • Total: <span className="font-semibold text-blue-600">{subscribers.length}</span> subscribers
                        </p>
                    </div>

                    {/* Main Card */}
                    <Card className="border-0 shadow-xl bg-white dark:bg-gray-900">
                        <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800">
                            <CardTitle className="text-2xl flex items-center gap-2">
                                <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xl">
                                    📧
                                </span>
                                Subscriber List
                            </CardTitle>
                            <CardDescription className="text-base">
                                View, update, and manage all email subscribers
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            {loading ? (
                                <div className="flex flex-col items-center justify-center py-20">
                                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                                    <p className="text-muted-foreground">Loading subscribers...</p>
                                </div>
                            ) : subscribers.length === 0 ? (
                                <div className="text-center py-20">
                                    <div className="w-20 h-20 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
                                        <span className="text-4xl">📭</span>
                                    </div>
                                    <p className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">No subscribers yet</p>
                                    <p className="text-muted-foreground">Subscribers will appear here once they sign up</p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <Table>
                                        <TableHeader>
                                            <TableRow className="bg-gray-50 dark:bg-gray-800/50">
                                                <TableHead className="font-semibold">Email Address</TableHead>
                                                <TableHead className="font-semibold">Status</TableHead>
                                                <TableHead className="font-semibold">Source</TableHead>
                                                <TableHead className="font-semibold">Subscribed At</TableHead>
                                                <TableHead className="text-right font-semibold">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {subscribers.map((subscriber) => (
                                                <TableRow key={subscriber.id} className="hover:bg-blue-50/50 dark:hover:bg-gray-800/50 transition-colors">
                                                    <TableCell className="font-medium">{subscriber.email}</TableCell>
                                                    <TableCell>
                                                        <span
                                                            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${subscriber.status === 'active'
                                                                    ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                                                                    : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                                                                }`}
                                                        >
                                                            {subscriber.status === 'active' ? '✓ ' : ''}
                                                            {subscriber.status.charAt(0).toUpperCase() + subscriber.status.slice(1)}
                                                        </span>
                                                    </TableCell>
                                                    <TableCell>
                                                        <span className="inline-flex items-center gap-1 text-sm">
                                                            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                                                            {subscriber.source}
                                                        </span>
                                                    </TableCell>
                                                    <TableCell className="text-sm text-muted-foreground">
                                                        {format(new Date(subscriber.subscribed_at), 'PPp')}
                                                    </TableCell>
                                                    <TableCell className="text-right space-x-2">
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            onClick={() => handleEdit(subscriber)}
                                                            className="hover:bg-blue-50 hover:text-blue-700 hover:border-blue-300"
                                                        >
                                                            ✏️ Edit
                                                        </Button>
                                                        <Button
                                                            variant="destructive"
                                                            size="sm"
                                                            onClick={() => setDeleteConfirm(subscriber)}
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

            {/* Edit Dialog */}
            <Dialog open={!!editingSubscriber} onOpenChange={() => setEditingSubscriber(null)}>
                <DialogContent className="sm:max-w-[500px]">
                    <DialogHeader>
                        <DialogTitle className="text-2xl flex items-center gap-2">
                            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm">
                                ✏️
                            </span>
                            Edit Subscriber
                        </DialogTitle>
                        <DialogDescription className="text-base">
                            Update subscriber information below
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-5 py-4">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Email Address</label>
                            <Input
                                value={editForm.email}
                                onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                                placeholder="subscriber@example.com"
                                className="h-11"
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Status</label>
                            <select
                                value={editForm.status}
                                onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                                className="flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            >
                                <option value="active">✓ Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="unsubscribed">Unsubscribed</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 dark:text-gray-300">Source</label>
                            <Input
                                value={editForm.source}
                                onChange={(e) => setEditForm({ ...editForm, source: e.target.value })}
                                placeholder="Newsletter, Website, etc."
                                className="h-11"
                            />
                        </div>
                    </div>
                    <DialogFooter className="gap-2">
                        <Button variant="outline" onClick={() => setEditingSubscriber(null)} className="h-11">
                            Cancel
                        </Button>
                        <Button onClick={handleUpdate} className="h-11 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800">
                            💾 Save Changes
                        </Button>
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
                            Are you sure you want to delete the subscriber{' '}
                            <strong className="text-gray-900 dark:text-gray-100">{deleteConfirm?.email}</strong>?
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
                            🗑️ Delete Subscriber
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
