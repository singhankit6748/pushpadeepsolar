import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { Calendar, User, ArrowRight, Tag, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Blog() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    document.title = "Blog - Pushpadeep Global | Solar News, Tips & Government Schemes";
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get(`${API}/blog`);
      setPosts(response.data);
    } catch (error) {
      console.error("Error fetching blog posts:", error);
    }
  };

  return (
    <div data-testid="blog-page">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-sky-50 py-16 md:py-20" data-testid="blog-hero">
        <div className="container-custom text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <BookOpen className="h-4 w-4" />
            Solar Blog
          </div>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Solar News, Tips & <span className="gradient-text">Government Schemes</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Stay updated with the latest information about solar energy, government subsidies, 
            installation tips, and industry news from Maharashtra.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section-padding bg-white" data-testid="blog-grid">
        <div className="container-custom">
          {/* Featured Post */}
          {posts.length > 0 && (
            <div className="mb-12" data-testid="featured-post">
              <Link to={`/blog/${posts[0].slug}`} className="block">
                <div className="grid lg:grid-cols-2 gap-8 items-center bg-slate-50 rounded-3xl overflow-hidden hover:shadow-lg transition-all">
                  <div className="h-64 lg:h-80 overflow-hidden">
                    <img 
                      src={posts[0].image_url}
                      alt={posts[0].title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="bg-secondary/10 text-secondary text-xs font-medium px-3 py-1 rounded-full">
                        Featured
                      </span>
                      <span className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">
                        {posts[0].category}
                      </span>
                    </div>
                    <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4 hover:text-primary transition-colors">
                      {posts[0].title}
                    </h2>
                    <p className="text-muted-foreground mb-6 line-clamp-3">
                      {posts[0].excerpt}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{posts[0].published_date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="h-4 w-4" />
                        <span>{posts[0].author}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          )}

          {/* Other Posts */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.slice(1).map((post) => (
              <Link 
                key={post.id}
                to={`/blog/${post.slug}`}
                className="blog-card group"
                data-testid={`blog-card-${post.id}`}
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={post.image_url}
                    alt={post.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="h-4 w-4 text-primary" />
                    <span className="text-xs font-medium text-primary">{post.category}</span>
                  </div>
                  <h3 className="font-heading font-bold text-lg mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      <span>{post.published_date}</span>
                    </div>
                    <span className="text-primary font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read More <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="py-16 md:py-20 bg-primary" data-testid="blog-cta">
        <div className="container-custom text-center">
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Stay Updated on Solar Schemes
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Follow us for the latest updates on government subsidies, solar technology, and tips to maximize your solar savings.
          </p>
          <Link to="/contact" data-testid="blog-contact-cta">
            <Button className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-4 font-semibold shadow-lg gap-2">
              Contact Us <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
