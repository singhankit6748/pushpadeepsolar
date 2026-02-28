import { useEffect } from "react";
import { Link } from "react-router-dom";
import { 
  Sun, Award, Users, Target, Eye, Shield, 
  Clock, CheckCircle2, ArrowRight, MapPin, Building2
} from "lucide-react";
import { Button } from "@/components/ui/button";

const TEAM_IMAGE = "https://images.pexels.com/photos/9875448/pexels-photo-9875448.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940";
const OFFICE_IMAGE = "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800";

const values = [
  { icon: Award, title: "Quality First", description: "We use only tier-1 solar panels and equipment from trusted manufacturers." },
  { icon: Users, title: "Customer Focus", description: "Your satisfaction is our priority. We provide personalized solutions for every customer." },
  { icon: Shield, title: "Trust & Integrity", description: "Transparent pricing, honest advice, and reliable after-sales support." },
  { icon: Clock, title: "Timely Delivery", description: "We respect your time and ensure project completion within committed timeline." },
];

const milestones = [
  { year: "2015", event: "Company Founded in Chandrapur" },
  { year: "2018", event: "Expanded to Nagpur" },
  { year: "2020", event: "50+ Installations Completed" },
  { year: "2022", event: "Opened Pune Branch" },
  { year: "2024", event: "100+ Happy Customers" },
];

const offices = [
  { city: "Chandrapur", type: "Head Office", address: "Chandrapur, Maharashtra" },
  { city: "Nagpur", type: "Branch Office", address: "Nagpur, Maharashtra" },
  { city: "Pune", type: "Branch Office", address: "Pune, Maharashtra" },
];

export default function About() {
  useEffect(() => {
    document.title = "About Us - Pushpadeep Global Trade and Services | Solar Installation Company";
  }, []);

  return (
    <div data-testid="about-page">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-sky-50 py-16 md:py-20" data-testid="about-hero">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Sun className="h-4 w-4" />
                About Pushpadeep Global
              </div>
              <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Powering Maharashtra with <span className="gradient-text">Clean Solar Energy</span>
              </h1>
              <p className="text-muted-foreground text-lg mb-6">
                Pushpadeep Global Trade and Services is a leading solar panel installation company 
                headquartered in Chandrapur, Maharashtra. With over 100 successful solar installations, 
                we have established ourselves as a trusted partner for residential, commercial, and 
                industrial solar projects.
              </p>
              <p className="text-muted-foreground mb-8">
                As a government-approved vendor for PM Surya Ghar Yojana and KUSUM scheme, we help 
                our customers maximize their savings through solar energy while contributing to a 
                sustainable future.
              </p>
              <Link to="/contact" data-testid="about-cta">
                <Button className="btn-primary gap-2">
                  Get Free Consultation <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            <div className="relative">
              <img 
                src={TEAM_IMAGE}
                alt="Pushpadeep Global Team"
                className="rounded-3xl shadow-xl w-full h-[350px] md:h-[450px] object-cover"
                loading="lazy"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-6 shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-secondary/10 flex items-center justify-center">
                    <Award className="h-7 w-7 text-secondary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">100+</p>
                    <p className="text-sm text-muted-foreground">Projects Completed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="section-padding bg-white" data-testid="vision-mission">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="service-card">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="h-7 w-7 text-primary" />
              </div>
              <h2 className="font-heading text-2xl font-bold mb-4">Our Vision</h2>
              <p className="text-muted-foreground">
                To be Maharashtra&apos;s most trusted solar energy partner, making clean and affordable 
                solar power accessible to every home, business, and farm. We envision a future where 
                100% of Maharashtra&apos;s energy needs are met through sustainable solar solutions.
              </p>
            </div>
            <div className="service-card">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-6">
                <Target className="h-7 w-7 text-secondary" />
              </div>
              <h2 className="font-heading text-2xl font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground">
                To provide world-class solar solutions with exceptional service quality. We are committed 
                to helping our customers reduce their electricity bills, achieve energy independence, and 
                contribute to environmental sustainability through our end-to-end solar services.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="section-padding bg-slate-50" data-testid="core-values">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Our Core Values
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div 
                key={index} 
                className="service-card text-center"
                data-testid={`value-${index}`}
              >
                <div className="service-icon-container mx-auto mb-4">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Journey */}
      <section className="section-padding bg-white" data-testid="company-journey">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-6">
                Our Journey
              </h2>
              <p className="text-muted-foreground mb-8">
                From a small startup in Chandrapur to becoming one of Maharashtra&apos;s leading solar 
                installation companies, our journey has been marked by continuous growth, learning, 
                and commitment to excellence.
              </p>

              <div className="space-y-4">
                {milestones.map((milestone, index) => (
                  <div 
                    key={index} 
                    className="flex items-center gap-4"
                    data-testid={`milestone-${index}`}
                  >
                    <div className="w-16 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <span className="font-bold text-primary">{milestone.year}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="h-5 w-5 text-green-500" />
                      <span className="text-foreground">{milestone.event}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <img 
                src={OFFICE_IMAGE}
                alt="Pushpadeep Global Office"
                className="rounded-3xl shadow-xl w-full h-[400px] object-cover"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Offices */}
      <section className="section-padding bg-slate-50" data-testid="offices-section">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Our Offices
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Serving Maharashtra from 3 strategic locations
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {offices.map((office, index) => (
              <div 
                key={index} 
                className="service-card text-center"
                data-testid={`office-${office.city.toLowerCase()}`}
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Building2 className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-xl mb-1">{office.city}</h3>
                <p className="text-secondary font-medium text-sm mb-3">{office.type}</p>
                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{office.address}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-primary" data-testid="about-cta-section">
        <div className="container-custom text-center">
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Partner with Us for Your Solar Journey
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Join 100+ satisfied customers who have made the switch to clean, affordable solar energy.
          </p>
          <Link to="/contact" data-testid="about-cta-contact">
            <Button className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-4 font-semibold shadow-lg gap-2">
              Contact Us Today <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
