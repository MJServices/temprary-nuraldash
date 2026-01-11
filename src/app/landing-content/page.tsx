"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { LandingPageContent } from "@/types/database";
import { Navigation } from "@/components/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function LandingContentPage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [data, setData] = useState<Partial<LandingPageContent>>({});

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    setLoading(true);
    // We assume there's only one row, or we take the most recent one/first one.
    // If multiple rows exist, this logic might need adjustment, but usually landing content is singleton.
    const { data: content, error } = await supabase
      .from("landing_page_content")
      .select("*")
      .limit(1)
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        // No rows found - create initialized state or handle empty
        console.log("No specific landing content found, starting fresh.");
        // We keep data empty or set defaults if we were creating, but we are updating.
        // However, to update, we need an ID. If no row exists, we might need to insert one first.
        // For now, let's assume we will INSERT if no ID exists on save.
      } else {
        console.error("Error fetching landing content:", error);
        alert("❌ Failed to fetch content: " + error.message);
      }
    } else {
      setData(content);
    }
    setLoading(false);
  };

  const handleChange = (field: keyof LandingPageContent, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      if (data.id) {
        // Update existing
        const { error } = await (supabase.from("landing_page_content") as any)
          .update(data)
          .eq("id", data.id);

        if (error) throw error;
        alert("✅ Content updated successfully!");
      } else {
        // Insert new (if table is empty)
        const { data: newRow, error } = await (
          supabase.from("landing_page_content") as any
        )
          .insert([data])
          .select()
          .single();

        if (error) throw error;
        setData(newRow);
        alert("✅ Content created successfully!");
      }
    } catch (error: any) {
      console.error("Error saving content:", error);
      alert("❌ Failed to save content: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
          <p className="text-muted-foreground">Loading content...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      <Navigation />

      <main className="container mx-auto py-10 px-6">
        <div className="space-y-6 max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="space-y-2">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                🎨 Landing Page Content
              </h2>
              <p className="text-lg text-muted-foreground">
                Manage and update text content across your landing page
              </p>
            </div>
            <Button
              onClick={handleSave}
              disabled={saving}
              className="h-12 px-8 text-base font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg"
            >
              {saving ? "💾 Saving..." : "💾 Save Changes"}
            </Button>
          </div>

          <div className="grid gap-8">
            {/* Hero Section */}
            <Card className="border-0 shadow-xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 border-b">
                <CardTitle className="text-xl text-blue-700">
                  🚀 Hero Section
                </CardTitle>
                <CardDescription>
                  Main heading and introduction at the top of the page
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 p-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Hero Heading
                  </label>
                  <Input
                    value={data.hero_heading || ""}
                    onChange={(e) =>
                      handleChange("hero_heading", e.target.value)
                    }
                    placeholder="Your Perfect AI Companion"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">
                    Hero Subheading
                  </label>
                  <Textarea
                    value={data.hero_subheading || ""}
                    onChange={(e) =>
                      handleChange("hero_subheading", e.target.value)
                    }
                    rows={3}
                    placeholder="Experience deep emotional connection..."
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">
                      Chat Button Text
                    </label>
                    <Input
                      value={data.hero_button_chat_text || ""}
                      onChange={(e) =>
                        handleChange("hero_button_chat_text", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">
                      Profile Button Text
                    </label>
                    <Input
                      value={data.hero_button_profile_text || ""}
                      onChange={(e) =>
                        handleChange("hero_button_profile_text", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">
                      Explore Button Text
                    </label>
                    <Input
                      value={data.hero_button_explore_text || ""}
                      onChange={(e) =>
                        handleChange("hero_button_explore_text", e.target.value)
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats Section */}
            <Card className="border-0 shadow-xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 border-b">
                <CardTitle className="text-xl text-purple-700">
                  📊 Statistics & Trust
                </CardTitle>
                <CardDescription>
                  Social proof numbers displayed below the hero
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {/* Rating */}
                  <div className="space-y-3 p-4 bg-gray-50 rounded-lg border">
                    <h4 className="font-semibold text-sm uppercase text-gray-500">
                      Rating
                    </h4>
                    <Input
                      value={data.stats_rating_value || ""}
                      onChange={(e) =>
                        handleChange("stats_rating_value", e.target.value)
                      }
                      placeholder="4.9"
                    />
                    <Input
                      value={data.stats_rating_label || ""}
                      onChange={(e) =>
                        handleChange("stats_rating_label", e.target.value)
                      }
                      placeholder="User Rating"
                    />
                  </div>
                  {/* Users */}
                  <div className="space-y-3 p-4 bg-gray-50 rounded-lg border">
                    <h4 className="font-semibold text-sm uppercase text-gray-500">
                      Users
                    </h4>
                    <Input
                      value={data.stats_users_value || ""}
                      onChange={(e) =>
                        handleChange("stats_users_value", e.target.value)
                      }
                      placeholder="50k+"
                    />
                    <Input
                      value={data.stats_users_label || ""}
                      onChange={(e) =>
                        handleChange("stats_users_label", e.target.value)
                      }
                      placeholder="Active Users"
                    />
                  </div>
                  {/* Satisfaction */}
                  <div className="space-y-3 p-4 bg-gray-50 rounded-lg border">
                    <h4 className="font-semibold text-sm uppercase text-gray-500">
                      Satisfaction
                    </h4>
                    <Input
                      value={data.stats_satisfaction_value || ""}
                      onChange={(e) =>
                        handleChange("stats_satisfaction_value", e.target.value)
                      }
                      placeholder="95%"
                    />
                    <Input
                      value={data.stats_satisfaction_label || ""}
                      onChange={(e) =>
                        handleChange("stats_satisfaction_label", e.target.value)
                      }
                      placeholder="Satisfaction Rate"
                    />
                  </div>
                  {/* Availability */}
                  <div className="space-y-3 p-4 bg-gray-50 rounded-lg border">
                    <h4 className="font-semibold text-sm uppercase text-gray-500">
                      Availability
                    </h4>
                    <Input
                      value={data.stats_availability_value || ""}
                      onChange={(e) =>
                        handleChange("stats_availability_value", e.target.value)
                      }
                      placeholder="24/7"
                    />
                    <Input
                      value={data.stats_availability_label || ""}
                      onChange={(e) =>
                        handleChange("stats_availability_label", e.target.value)
                      }
                      placeholder="Available"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Headings Section */}
            <Card className="border-0 shadow-xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-green-50 to-teal-50 border-b">
                <CardTitle className="text-xl text-teal-700">
                  📝 Section Headings
                </CardTitle>
                <CardDescription>
                  Headings and subheadings for various page sections
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6 p-6">
                {/* Pricing */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-lg border-b pb-2">
                    Pricing Section
                  </h3>
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">
                        Heading
                      </label>
                      <Input
                        value={data.pricing_heading || ""}
                        onChange={(e) =>
                          handleChange("pricing_heading", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">
                        Subheading
                      </label>
                      <Textarea
                        value={data.pricing_subheading || ""}
                        onChange={(e) =>
                          handleChange("pricing_subheading", e.target.value)
                        }
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                {/* Blog */}
                <div className="space-y-4 pt-4">
                  <h3 className="font-semibold text-lg border-b pb-2">
                    Blog/Insights Section
                  </h3>
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">
                        Heading
                      </label>
                      <Input
                        value={data.blog_heading || ""}
                        onChange={(e) =>
                          handleChange("blog_heading", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">
                        Subheading
                      </label>
                      <Textarea
                        value={data.blog_subheading || ""}
                        onChange={(e) =>
                          handleChange("blog_subheading", e.target.value)
                        }
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                {/* Newsletter */}
                <div className="space-y-4 pt-4">
                  <h3 className="font-semibold text-lg border-b pb-2">
                    Newsletter Section
                  </h3>
                  <div className="grid gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">
                        Heading
                      </label>
                      <Input
                        value={data.newsletter_heading || ""}
                        onChange={(e) =>
                          handleChange("newsletter_heading", e.target.value)
                        }
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-gray-700">
                        Subheading
                      </label>
                      <Textarea
                        value={data.newsletter_subheading || ""}
                        onChange={(e) =>
                          handleChange("newsletter_subheading", e.target.value)
                        }
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="space-y-4 pt-4">
                  <h3 className="font-semibold text-lg border-b pb-2">
                    Footer
                  </h3>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700">
                      Copyright Text
                    </label>
                    <Input
                      value={data.footer_text || ""}
                      onChange={(e) =>
                        handleChange("footer_text", e.target.value)
                      }
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-end pt-4">
            <Button
              onClick={handleSave}
              disabled={saving}
              className="h-12 px-8 text-base font-semibold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg"
            >
              {saving ? "💾 Saving..." : "💾 Save Changes"}
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
