import { useEffect } from "react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import InquiryForm from "@/components/forms/InquiryForm";

const PHONE = "8055549339";
const EMAIL = "gosolarwithpgts@gmail.com";

const offices = [
  {
    city: "Chandrapur (Head Office)",
    address: "Chandrapur, Maharashtra 442401",
    phone: PHONE,
  },
  {
    city: "Nagpur Branch",
    address: "Nagpur, Maharashtra",
    phone: PHONE,
  },
  {
    city: "Pune Branch",
    address: "Pune, Maharashtra",
    phone: PHONE,
  },
];

export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us - Pushpadeep Global | Solar Installation Chandrapur, Nagpur, Pune";
  }, []);

  return (
    <div data-testid="contact-page">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-sky-50 py-16 md:py-20" data-testid="contact-hero">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                <Phone className="h-4 w-4" />
                Get In Touch
              </div>
              <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                Let&apos;s Start Your <span className="gradient-text">Solar Journey</span>
              </h1>
              <p className="text-muted-foreground text-lg mb-8">
                Have questions about solar installation? Want a free quote? Our team is here to help. 
                Reach out to us through any of the channels below or fill out the inquiry form.
              </p>

              {/* Quick Contact */}
              <div className="space-y-4 mb-10">
                <a 
                  href={`tel:${PHONE}`}
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all"
                  data-testid="contact-phone"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Call Us</p>
                    <p className="text-muted-foreground">+91 {PHONE}</p>
                  </div>
                </a>

                <a 
                  href={`mailto:${EMAIL}`}
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all"
                  data-testid="contact-email"
                >
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Mail className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <p className="font-medium">Email Us</p>
                    <p className="text-muted-foreground">{EMAIL}</p>
                  </div>
                </a>

                <a 
                  href={`https://wa.me/91${PHONE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all"
                  data-testid="contact-whatsapp"
                >
                  <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                    <MessageCircle className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <p className="font-medium">WhatsApp</p>
                    <p className="text-muted-foreground">Chat with us instantly</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Business Hours</p>
                    <p className="text-muted-foreground">Mon - Sat: 9:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <div className="bg-white rounded-3xl p-6 md:p-8 shadow-xl" data-testid="contact-form-card">
              <h2 className="font-heading text-2xl font-bold mb-2">Request a Free Quote</h2>
              <p className="text-muted-foreground mb-6">
                Fill out the form below and we&apos;ll get back to you within 24 hours.
              </p>
              <InquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="section-padding bg-white" data-testid="office-locations">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
              Our Office Locations
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Visit us at any of our offices in Maharashtra
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {offices.map((office, index) => (
              <div 
                key={index}
                className="service-card text-center"
                data-testid={`office-card-${index}`}
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2">{office.city}</h3>
                <p className="text-muted-foreground text-sm mb-3">{office.address}</p>
                <a 
                  href={`tel:${office.phone}`}
                  className="text-primary font-medium text-sm hover:underline"
                >
                  +91 {office.phone}
                </a>
              </div>
            ))}
          </div>

          {/* Google Map */}
          <div className="map-container" data-testid="google-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120566.01742839378!2d79.22045523242786!3d19.961508299556783!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd2d1e9e5f33fe5%3A0x1da1bf1f96a5a18b!2sChandrapur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pushpadeep Global Office Location - Chandrapur, Maharashtra"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
}
