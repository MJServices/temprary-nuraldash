export interface Subscriber {
  id: string;
  email: string;
  subscribed_at: string;
  status: string;
  source: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  author_bio: string | null;
  author_image: string | null;
  published_at: string;
  status: string;
  tags: string[];
  category: string | null;
  views: string;
  likes: number;
  comments: number;
  read_time: string | null;
  related_topics: string[];
  key_takeaways: string[];
  created_at: string;
  updated_at: string;
}

export interface LandingPageContent {
  id: string;
  hero_heading: string;
  hero_subheading: string;
  hero_button_chat_text: string;
  hero_button_profile_text: string;
  hero_button_explore_text: string;
  stats_rating_value: string;
  stats_rating_label: string;
  stats_users_value: string;
  stats_users_label: string;
  stats_satisfaction_value: string;
  stats_satisfaction_label: string;
  stats_availability_value: string;
  stats_availability_label: string;
  pricing_heading: string;
  pricing_subheading: string;
  blog_heading: string;
  blog_subheading: string;
  newsletter_heading: string;
  newsletter_subheading: string;
  footer_text: string;
  created_at: string;
  updated_at: string;
}

export interface Database {
  public: {
    Tables: {
      subscribers: {
        Row: Subscriber;
        Insert: Omit<Subscriber, "id" | "subscribed_at">;
        Update: Partial<Omit<Subscriber, "id">>;
      };
      blog_posts: {
        Row: BlogPost;
        Insert: Omit<BlogPost, "created_at" | "updated_at">;
        Update: Partial<Omit<BlogPost, "id" | "created_at" | "updated_at">>;
      };
      landing_page_content: {
        Row: LandingPageContent;
        Insert: Omit<LandingPageContent, "id" | "created_at" | "updated_at">;
        Update: Partial<
          Omit<LandingPageContent, "id" | "created_at" | "updated_at">
        >;
      };
    };
  };
}
