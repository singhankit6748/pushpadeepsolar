import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { 
  Sun, Zap, Shield, Clock, Award, Users, ArrowRight, 
  CheckCircle2, Home as HomeIcon, Building2, Factory, 
  Star, Phone, ChevronRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import InquiryForm from "@/components/forms/InquiryForm";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const HERO_IMAGE = "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1200";

const stats = [
  { number: "100+", label: "Happy Customers", icon: Users },
  { number: "25", label: "Years Warranty", icon: Shield },
  { number: "7+", label: "Cities Covered", icon: Building2 },
  { number: "500+", label: "kW Installed", icon: Zap },
];

const usps = [
  { icon: Award, title: "Government Approved", description: "Registered vendor for PM Surya Ghar Yojana" },
  { icon: Shield, title: "25-Year Warranty", description: "Performance guarantee on all solar panels" },
  { icon: Clock, title: "On-Time Delivery", description: "Project completion within committed timeline" },
  { icon: CheckCircle2, title: "End-to-End Service", description: "From survey to installation to maintenance" },
];

const services = [
  { id: "residential", icon: HomeIcon, title: "Residential Solar", description: "Complete rooftop solutions for homes" },
  { id: "commercial", icon: Building2, title: "Commercial Solar", description: "Solar for offices, malls & hospitals" },
  { id: "industrial", icon: Factory, title: "Industrial Projects", description: "Large-scale EPC for factories" },
];

export default function Home() {
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    document.title = "Pushpadeep Global - Best Solar Installation Company in Chandrapur, Maharashtra";
    
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Leading solar panel installation company in Chandrapur, Nagpur & Pune. Government approved contractor with 100+ successful projects. Get up to Rs 78,000 subsidy under PM Surya Ghar Yojana.');
    }

    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await axios.get(`${API}/testimonials`);
      setTestimonials(response.data.slice(0, 3));
    } catch (error) {
      console.error("Error fetching testimonials:", error);
    }
  };

  return (
    <div data-testid="home-page">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-sky-50" data-testid="hero-section">
        <div className="container-custom py-12 md:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Hero Content */}
            <div className="order-2 lg:order-1 animate-slide-up">
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sun className="h-4 w-4" />
                <span>PM Surya Ghar Yojana - Get Rs 78,000 Subsidy</span>
              </div>
              
              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground mb-6 leading-tight">
                Switch to Solar & <span className="gradient-text">Save 100%</span> Electricity Bills
              </h1>
              
              <p className="text-base md:text-lg text-muted-foreground mb-8 max-w-xl">
                Trusted by 100+ homes & businesses in Maharashtra. Government approved solar contractor 
                with end-to-end EPC solutions in Chandrapur, Nagpur & Pune.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link to="/contact" data-testid="hero-cta-quote">
                  <Button className="btn-cta gap-2 w-full sm:w-auto">
                    Get Free Quote <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <a href="tel:8055549339" data-testid="hero-cta-call">
                  <Button className="btn-secondary gap-2 w-full sm:w-auto">
                    <Phone className="h-4 w-4" /> Call: 8055549339
                  </Button>
                </a>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-primary/20 border-2 border-white flex items-center justify-center">
                        <Users className="h-4 w-4 text-primary" />
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">100+ Happy Customers</span>
                </div>
                <div className="flex items-center gap-1">
                  {[1,2,3,4,5].map((i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                  ))}
                  <span className="text-sm text-muted-foreground ml-1">4.5/5 Rating</span>
                </div>
              </div>
            </div>

            {/* Hero Image */}
            <div className="order-1 lg:order-2">
              <img 
                src={HERO_IMAGE}
                alt="Solar Panel Installation in Maharashtra"
                className="rounded-3xl shadow-2xl w-full object-cover h-[300px] md:h-[450px]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-primary py-12 md:py-16" data-testid="stats-section">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center text-white">
                <stat.icon className="h-8 w-8 mx-auto mb-3 opacity-80" />
                <p className="text-3xl md:text-4xl font-bold mb-1">{stat.number}</p>
                <p className="text-sm opacity-80">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USPs Section */}
      <section className="section-padding bg-white" data-testid="usp-section">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Why Choose Pushpadeep Global?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Maharashtra&apos;s trusted solar partner with proven track record
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {usps.map((usp, index) => (
              <div 
                key={index} 
                className="service-card text-center"
                data-testid={`usp-card-${index}`}
              >
                <div className="service-icon-container mx-auto mb-4">
                  <usp.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{usp.title}</h3>
                <p className="text-sm text-muted-foreground">{usp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section-padding bg-slate-50" data-testid="services-preview">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
                Our Solar Services
              </h2>
              <p className="text-muted-foreground">Complete solar solutions for every need</p>
            </div>
            <Link to="/services" data-testid="view-all-services">
              <Button variant="outline" className="gap-2">
                View All Services <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service) => (
              <Link 
                key={service.id} 
                to={`/services#${service.id}`}
                className="service-card"
                data-testid={`service-card-${service.id}`}
              >
                <div className="service-icon-container mb-4">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <span className="text-primary font-medium text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                  Learn More <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Government Scheme Section */}
      <section className="section-padding bg-gradient-to-br from-primary/5 via-white to-secondary/5" data-testid="scheme-section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Award className="h-4 w-4" />
                Government Scheme
              </div>
              <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
                PM Surya Ghar Muft Bijli Yojana
              </h2>
              <p className="text-muted-foreground mb-6">
                Get up to <span className="text-secondary font-bold">Rs 78,000 subsidy</span> from the 
                Government of India for installing rooftop solar panels on your home. We handle the 
                complete process from application to installation.
              </p>
              
              <ul className="space-y-3 mb-8">
                {[
                  "Up to 3 kW: Rs 30,000/kW subsidy",
                  "Maximum subsidy: Rs 78,000",
                  "Direct bank transfer of subsidy",
                  "Net metering included",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link to="/blog/pm-surya-ghar-muft-bijli-yojana-guide" data-testid="scheme-learn-more">
                <Button className="btn-primary gap-2">
                  Learn About Subsidy <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="font-heading font-semibold text-xl mb-6">Subsidy Calculator</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
                  <span className="text-muted-foreground">1 kW System</span>
                  <span className="font-bold text-primary">Rs 30,000</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl">
                  <span className="text-muted-foreground">2 kW System</span>
                  <span className="font-bold text-primary">Rs 60,000</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-secondary/10 rounded-xl border-2 border-secondary">
                  <span className="font-medium">3 kW System</span>
                  <span className="font-bold text-secondary">Rs 78,000</span>
                </div>
                <p className="text-sm text-muted-foreground text-center mt-4">
                  * Maximum subsidy capped at Rs 78,000
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="section-padding bg-white" data-testid="testimonials-preview">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
                What Our Customers Say
              </h2>
              <p className="text-muted-foreground">100+ happy customers across Maharashtra</p>
            </div>
            <Link to="/testimonials" data-testid="view-all-testimonials">
              <Button variant="outline" className="gap-2">
                View All Reviews <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div 
                key={testimonial.id} 
                className="testimonial-card"
                data-testid={`testimonial-${testimonial.id}`}
              >
                <div className="flex items-center gap-1 mb-4">
                  {[1,2,3,4,5].map((i) => (
                    <Star 
                      key={i} 
                      className={`h-4 w-4 ${i <= testimonial.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'}`} 
                    />
                  ))}
                </div>
                <p className="text-foreground mb-4 line-clamp-4">&ldquo;{testimonial.review}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="font-bold text-primary">{testimonial.name.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="font-medium text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.location} • {testimonial.project_type}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary" data-testid="cta-section">
        <div className="container-custom text-center">
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Go Solar?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Get a free consultation and quote for your home or business. Our experts will help you 
            find the perfect solar solution with maximum subsidy benefits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" data-testid="cta-get-quote">
              <Button className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-4 font-semibold shadow-lg gap-2">
                Get Free Quote <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="tel:8055549339" data-testid="cta-call">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white/10 rounded-full px-8 py-4 font-semibold gap-2">
                <Phone className="h-4 w-4" /> 8055549339
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
