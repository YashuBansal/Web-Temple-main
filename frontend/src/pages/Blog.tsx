import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, ArrowRight, Clock } from "lucide-react";
import { useEffect } from "react";

const categories = ["All", "Web Development", "Mobile Apps", "UI/UX", "Tech Trends", "AI & ML"];

const featuredPost = {
  id: 1,
  title: "The Future of Web Development: Trends to Watch in 2024",
  excerpt: "Explore the latest trends shaping the future of web development, from AI integration to progressive web apps and beyond.",
  content: "The web development landscape is evolving rapidly, with new technologies and methodologies emerging regularly...",
  image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=400&fit=crop",
  author: "Sarah Johnson",
  authorImage: "https://images.unsplash.com/photo-1494790108755-2616b612c3b4?w=50&h=50&fit=crop&crop=face",
  date: "March 15, 2024",
  readTime: "8 min read",
  category: "Tech Trends",
  featured: true
};

const blogPosts = [
  {
    id: 2,
    title: "Building Scalable React Applications",
    excerpt: "Best practices for building React applications that can grow with your business needs.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=300&fit=crop",
    author: "Mike Chen",
    authorImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50&fit=crop&crop=face",
    date: "March 12, 2024",
    readTime: "6 min read",
    category: "Web Development"
  },
  {
    id: 3,
    title: "Mobile App Development: Native vs Cross-Platform",
    excerpt: "A comprehensive comparison of native and cross-platform mobile development approaches.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
    author: "Emily Rodriguez",
    authorImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face",
    date: "March 10, 2024",
    readTime: "7 min read",
    category: "Mobile Apps"
  },
  {
    id: 4,
    title: "UI/UX Design Principles for Better User Experience",
    excerpt: "Essential design principles that every designer should know to create exceptional user experiences.",
    image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=400&h=300&fit=crop",
    author: "David Wilson",
    authorImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face",
    date: "March 8, 2024",
    readTime: "5 min read",
    category: "UI/UX"
  },
  {
    id: 5,
    title: "Introduction to Machine Learning in Web Development",
    excerpt: "How machine learning is transforming web development and practical implementation strategies.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop",
    author: "Lisa Wang",
    authorImage: "https://images.unsplash.com/photo-1534751516642-a1af1ef26a56?w=50&h=50&fit=crop&crop=face",
    date: "March 5, 2024",
    readTime: "9 min read",
    category: "AI & ML"
  },
  {
    id: 6,
    title: "Cloud Migration Strategies for Modern Applications",
    excerpt: "A step-by-step guide to successfully migrating your applications to the cloud.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop",
    author: "James Thompson",
    authorImage: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=50&h=50&fit=crop&crop=face",
    date: "March 3, 2024",
    readTime: "10 min read",
    category: "Tech Trends"
  },
  {
    id: 7,
    title: "API Design Best Practices",
    excerpt: "Guidelines for designing robust and scalable APIs that developers love to use.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&h=300&fit=crop",
    author: "Sarah Johnson",
    authorImage: "https://images.unsplash.com/photo-1494790108755-2616b612c3b4?w=50&h=50&fit=crop&crop=face",
    date: "March 1, 2024",
    readTime: "6 min read",
    category: "Web Development"
  }
];

export default function Blog() {
  useEffect(() => {
      document.title = "Blogs | Web Temple";
    }, []);
  return (
    <Layout>
      {/* Hero Section */}
      <section className="hero-bg section-padding">
        <div className="container-custom text-center">
          <h1 className="text-5xl lg:text-7xl font-bold mb-8">
            Tech <span className="text-gradient-primary">Insights</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Stay updated with the latest trends, best practices, and insights 
            from the world of technology and digital innovation.
          </p>
        </div>
      </section>

      {/* Filter and Blog Posts */}
      <section className="section-padding bg-foreground">
        <div className="container-custom">
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                className={category === "All" ? "btn-primary" : "btn-ghost"}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Blog Posts Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="card-glass overflow-hidden hover-lift">
                <div className="relative">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-surface/80 text-foreground">
                    {post.category}
                  </Badge>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 hover:text-primary transition-colors cursor-pointer">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground mb-6">{post.excerpt}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={post.authorImage} 
                        alt={post.author}
                        className="w-8 h-8 rounded-full"
                      />
                      <div>
                        <p className="text-sm font-medium">{post.author}</p>
                        <p className="text-xs text-muted-foreground">{post.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Clock className="h-3 w-3 mr-1" />
                      {post.readTime}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button className="btn-primary">
              Load More Articles
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
}