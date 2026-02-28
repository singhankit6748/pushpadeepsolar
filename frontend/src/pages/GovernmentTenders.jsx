import { useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Award, FileText, CheckCircle2, ArrowRight, 
  Building2, Users, Shield, Clock
} from "lucide-react";
import { Button } from "@/components/ui/button";

const schemes = [
  {
    name: "PM Surya Ghar Muft Bijli Yojana",
    description: "Central government scheme for residential rooftop solar with up to Rs 78,000 subsidy.",
    subsidy: "Up to Rs 78,000",
    eligibility: "Residential consumers with valid electricity connection",
    link: "/blog/pm-surya-ghar-muft-bijli-yojana-guide",
  },
  {
    name: "PM-KUSUM Yojana",
    description: "Solar pump scheme for farmers with 60% subsidy (30% central + 30% state).",
    subsidy: "60% of total cost",
    eligibility: "Farmers with agricultural land",
    link: "/blog/kusum-yojana-solar-agriculture-maharashtra",
  },
  {
    name: "MSEDCL Net Metering",
    description: "Maharashtra state policy for rooftop solar with net metering facility.",
    subsidy: "Grid export credit",
    eligibility: "All MSEDCL consumers",
    link: "/blog",
  },
];

const governmentProjects = [
  {
    title: "Government School Solar Project",
    location: "Bhandara District",
    capacity: "25 kW",
    scheme: "PM Surya Ghar",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600",
  },
  {
    title: "Taluka Office Solar Installation",
    location: "Chandrapur",
    capacity: "15 kW",
    scheme: "State Government",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600",
  },
  {
    title: "PHC Solar Power Plant",
    location: "Wardha",
    capacity: "10 kW",
    scheme: "Health Department",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=600",
  },
];

const capabilities = [
  { icon: Award, title: "Government Approved", description: "Registered vendor for central and state solar schemes" },
  { icon: FileText, title: "Tender Expertise", description: "Experienced in government tender documentation and compliance" },
  { icon: Users, title: "Dedicated Team", description: "Specialized team for government project execution" },
  { icon: Shield, title: "Quality Certified", description: "ISO certified with MNRE empanelment" },
];

export default function GovernmentTenders() {
  useEffect(() => {
    document.title = "Government Solar Tenders & Projects - Pushpadeep Global | Maharashtra";
  }, []);

  return (
    <div data-testid="government-tenders-page">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-sky-50 py-16 md:py-20" data-testid="govt-hero">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Award className="h-4 w-4" />
                Government Approved Contractor
              </div>
              <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Government Solar Tenders & <span className="gradient-text">EPC Projects</span>
              </h1>
              <p className="text-muted-foreground text-lg mb-6">
                Pushpadeep Global is a registered vendor for government solar schemes including 
                PM Surya Ghar Yojana, KUSUM, and state government tenders. We have successfully 
                executed multiple projects for government departments across Maharashtra.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact" data-testid="govt-cta">
                  <Button className="btn-primary gap-2">
                    Partner With Us <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800"
                alt="Government Solar Project"
                className="rounded-3xl shadow-xl w-full h-[350px] md:h-[450px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Capabilities */}
      <section className="section-padding bg-white" data-testid="capabilities-section">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Our Government Project Capabilities
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Equipped to handle government solar projects of any scale
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, index) => (
              <div 
                key={index} 
                className="service-card text-center"
                data-testid={`capability-${index}`}
              >
                <div className="service-icon-container mx-auto mb-4">
                  <cap.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{cap.title}</h3>
                <p className="text-sm text-muted-foreground">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Government Schemes */}
      <section className="section-padding bg-slate-50" data-testid="schemes-section">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Government Solar Schemes We Execute
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Registered vendor for major central and state solar schemes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {schemes.map((scheme, index) => (
              <div 
                key={index} 
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all"
                data-testid={`scheme-card-${index}`}
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                  <FileText className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2">{scheme.name}</h3>
                <p className="text-muted-foreground text-sm mb-4">{scheme.description}</p>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm"><strong>Subsidy:</strong> {scheme.subsidy}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="text-sm"><strong>For:</strong> {scheme.eligibility}</span>
                  </div>
                </div>

                <Link to={scheme.link} className="text-primary font-medium text-sm flex items-center gap-1 hover:gap-2 transition-all">
                  Learn More <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Completed Government Projects */}
      <section className="section-padding bg-white" data-testid="govt-projects-section">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Completed Government Projects
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Successfully executed solar projects for government departments
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {governmentProjects.map((project, index) => (
              <div 
                key={index} 
                className="project-card overflow-hidden"
                data-testid={`govt-project-${index}`}
              >
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-green-500 text-white text-xs font-medium px-3 py-1 rounded-full">
                      {project.status}
                    </span>
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <h3 className="font-heading font-bold text-lg mb-2">{project.title}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      <span>{project.capacity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4" />
                      <span>{project.scheme}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary" data-testid="govt-cta-section">
        <div className="container-custom text-center">
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Looking for Government Solar Project Partner?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Partner with us for reliable execution of government solar tenders and schemes in Maharashtra.
          </p>
          <Link to="/contact" data-testid="govt-contact-cta">
            <Button className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-4 font-semibold shadow-lg gap-2">
              Contact Our Team <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
