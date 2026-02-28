import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { 
  Home, Building2, Factory, Wrench, Sun, Settings, 
  FileText, ArrowRight, CheckCircle2, Phone
} from "lucide-react";
import { Button } from "@/components/ui/button";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const iconMap = {
  Home: Home,
  Building2: Building2,
  Factory: Factory,
  Wrench: Wrench,
  Sun: Sun,
  Settings: Settings,
  FileText: FileText,
};

const serviceDetails = {
  residential: {
    title: "Residential Solar Installation",
    description: "Complete rooftop solar solutions for homes with net metering setup. Perfect for families looking to reduce electricity bills and become energy independent.",
    features: [
      "On-grid and off-grid solutions",
      "Net metering setup included",
      "PM Surya Ghar subsidy assistance",
      "25-year panel warranty",
      "Free site survey",
    ],
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800",
  },
  commercial: {
    title: "Commercial Solar Solutions",
    description: "Solar systems for offices, malls, hospitals, and commercial buildings. Reduce operational costs and enhance your green credentials.",
    features: [
      "Customized system design",
      "High-efficiency panels",
      "MSEDCL approvals handled",
      "Performance monitoring",
      "Financing options available",
    ],
    image: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=800",
  },
  industrial: {
    title: "Industrial Solar Projects",
    description: "Large-scale solar EPC projects for factories and industrial units. Maximize energy savings with industrial-grade solar installations.",
    features: [
      "Turnkey EPC solutions",
      "Ground and rooftop mounting",
      "Power plant design",
      "SCADA monitoring",
      "O&M services",
    ],
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800",
  },
  epc: {
    title: "Solar EPC Services",
    description: "End-to-end Engineering, Procurement, and Construction services for solar projects of any scale.",
    features: [
      "Complete project management",
      "Quality equipment sourcing",
      "Expert installation team",
      "Testing & commissioning",
      "Documentation support",
    ],
    image: "https://images.pexels.com/photos/9875448/pexels-photo-9875448.jpeg?auto=compress&w=800",
  },
  rooftop: {
    title: "Rooftop Solar Systems",
    description: "On-grid, off-grid, and hybrid rooftop solar installations tailored to your energy needs and roof space.",
    features: [
      "Space-efficient design",
      "Multiple technology options",
      "Battery backup available",
      "Smart inverters",
      "Remote monitoring",
    ],
    image: "https://images.unsplash.com/photo-1559079680-d7d0f01f7cfd?w=800",
  },
  maintenance: {
    title: "Solar Panel Maintenance & AMC",
    description: "Regular maintenance, cleaning, and performance monitoring to ensure your solar system operates at peak efficiency.",
    features: [
      "Panel cleaning services",
      "Inverter maintenance",
      "Performance analysis",
      "Fault detection",
      "Annual maintenance contracts",
    ],
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800",
  },
  government: {
    title: "Government Tender Execution",
    description: "Experienced in executing solar projects under government tenders including PM Surya Ghar, KUSUM, and state schemes.",
    features: [
      "Tender documentation",
      "Compliance management",
      "Quality certifications",
      "Timely execution",
      "Post-project support",
    ],
    image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800",
  },
};

export default function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    document.title = "Solar Services - Pushpadeep Global | Residential, Commercial & Industrial Solar";
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const response = await axios.get(`${API}/services`);
      setServices(response.data.services);
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  return (
    <div data-testid="services-page">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-sky-50 py-16 md:py-20" data-testid="services-hero">
        <div className="container-custom text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sun className="h-4 w-4" />
            Our Solar Services
          </div>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Complete Solar Solutions for <span className="gradient-text">Every Need</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-8">
            From residential rooftops to large industrial projects, we provide end-to-end solar 
            solutions with quality equipment, expert installation, and reliable after-sales support.
          </p>
          <Link to="/contact" data-testid="services-cta">
            <Button className="btn-primary gap-2">
              Get Free Quote <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white" data-testid="services-grid">
        <div className="container-custom">
          <div className="space-y-20">
            {services.map((service, index) => {
              const IconComponent = iconMap[service.icon] || Sun;
              const details = serviceDetails[service.id] || {};
              const isReverse = index % 2 === 1;

              return (
                <div 
                  key={service.id}
                  id={service.id}
                  className={`grid lg:grid-cols-2 gap-10 items-center ${isReverse ? 'lg:flex-row-reverse' : ''}`}
                  data-testid={`service-section-${service.id}`}
                >
                  <div className={isReverse ? 'lg:order-2' : ''}>
                    <div className="service-icon-container w-14 h-14 mb-6">
                      <IconComponent className="h-7 w-7 text-primary" />
                    </div>
                    <h2 className="font-heading text-2xl md:text-3xl font-bold mb-4">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground mb-6">
                      {details.description || service.description}
                    </p>
                    
                    {details.features && (
                      <ul className="space-y-3 mb-8">
                        {details.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-3">
                            <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link to="/contact" data-testid={`service-quote-${service.id}`}>
                        <Button className="btn-primary gap-2">
                          Get Quote <ArrowRight className="h-4 w-4" />
                        </Button>
                      </Link>
                      <a href="tel:8055549339">
                        <Button variant="outline" className="gap-2">
                          <Phone className="h-4 w-4" /> Call Now
                        </Button>
                      </a>
                    </div>
                  </div>

                  <div className={isReverse ? 'lg:order-1' : ''}>
                    <img 
                      src={details.image || `https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800`}
                      alt={service.title}
                      className="rounded-3xl shadow-xl w-full h-[300px] md:h-[400px] object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary" data-testid="services-cta-section">
        <div className="container-custom text-center">
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Our solar experts will assess your requirements and recommend the best solution for your needs and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" data-testid="services-contact-cta">
              <Button className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-4 font-semibold shadow-lg gap-2">
                Free Consultation <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <a href="tel:8055549339">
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
