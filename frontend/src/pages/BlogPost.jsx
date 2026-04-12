import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { Calendar, User, ArrowLeft, Tag, Share2, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [slug, fetchPost]);

  const fetchPost = async () => {
    try {
      const response = await axios.get(`${API}/blog/${slug}`);
      setPost(response.data);
      document.title = `${response.data.title} - Pushpadeep Global Blog`;
    } catch (error) {
      console.error("Error fetching blog post:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center" data-testid="post-not-found">
        <h1 className="font-heading text-2xl font-bold mb-4">Post Not Found</h1>
        <Link to="/blog">
          <Button className="btn-primary gap-2">
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div data-testid="blog-post-page">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-sky-50 py-12 md:py-16" data-testid="post-hero">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {/* Back Link */}
            <Link 
              to="/blog" 
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-6 transition-colors"
              data-testid="back-to-blog"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>

            {/* Category & Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="bg-primary/10 text-primary text-sm font-medium px-4 py-1 rounded-full flex items-center gap-1">
                <Tag className="h-4 w-4" />
                {post.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              {post.title}
            </h1>

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-8">
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <span>{post.published_date}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="h-5 w-5" />
                <span>{post.author}</span>
              </div>
            </div>

            {/* Featured Image */}
            <img 
              src={post.image_url}
              alt={post.title}
              className="w-full h-[300px] md:h-[400px] object-cover rounded-3xl shadow-xl"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="section-padding bg-white" data-testid="post-content">
        <div className="container-custom">
          <div className="grid lg:grid-cols-4 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-3">
              <article 
                className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:font-bold prose-a:text-primary"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Share */}
              <div className="mt-10 pt-8 border-t border-slate-100">
                <div className="flex items-center gap-4">
                  <span className="font-medium flex items-center gap-2">
                    <Share2 className="h-5 w-5" /> Share this article
                  </span>
                  <div className="flex gap-2">
                    <a 
                      href={`https://wa.me/?text=${encodeURIComponent(post.title + ' ' + window.location.href)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center hover:bg-green-200 transition-colors"
                      data-testid="share-whatsapp"
                    >
                      <span className="text-green-600 font-bold">W</span>
                    </a>
                    <a 
                      href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center hover:bg-blue-200 transition-colors"
                      data-testid="share-facebook"
                    >
                      <span className="text-blue-600 font-bold">F</span>
                    </a>
                    <a 
                      href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center hover:bg-sky-200 transition-colors"
                      data-testid="share-twitter"
                    >
                      <span className="text-sky-600 font-bold">X</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* CTA Card */}
                <div className="bg-primary/5 rounded-2xl p-6" data-testid="sidebar-cta">
                  <h3 className="font-heading font-bold text-lg mb-3">
                    Ready to Go Solar?
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">
                    Get a free consultation and quote for your solar installation.
                  </p>
                  <Link to="/contact">
                    <Button className="btn-primary w-full">Get Free Quote</Button>
                  </Link>
                  <a 
                    href="tel:8055549339"
                    className="mt-3 flex items-center justify-center gap-2 text-primary font-medium text-sm"
                  >
                    <Phone className="h-4 w-4" />
                    8055549339
                  </a>
                </div>

                {/* Related Links */}
                <div className="bg-slate-50 rounded-2xl p-6" data-testid="sidebar-links">
                  <h3 className="font-heading font-bold text-lg mb-4">
                    Explore More
                  </h3>
                  <ul className="space-y-3">
                    <li>
                      <Link to="/services" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                        Our Services
                      </Link>
                    </li>
                    <li>
                      <Link to="/portfolio" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                        View Portfolio
                      </Link>
                    </li>
                    <li>
                      <Link to="/government-tenders" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                        Government Schemes
                      </Link>
                    </li>
                    <li>
                      <Link to="/faq" className="text-muted-foreground hover:text-primary transition-colors text-sm">
                        FAQs
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary" data-testid="post-cta">
        <div className="container-custom text-center">
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Have Questions About Solar?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Our experts are here to help you understand solar benefits and find the right solution for your needs.
          </p>
          <Link to="/contact" data-testid="post-contact-cta">
            <Button className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-4 font-semibold shadow-lg">
              Contact Us Today
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
