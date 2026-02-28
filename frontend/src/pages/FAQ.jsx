import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { HelpCircle, ArrowRight, Phone, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function FAQ() {
  const [faqs, setFaqs] = useState([]);
  const [filteredFaqs, setFilteredFaqs] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    document.title = "FAQ - Pushpadeep Global | Solar Installation Questions Answered";
    fetchFaqs();
  }, []);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredFaqs(faqs);
    } else {
      const filtered = faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredFaqs(filtered);
    }
  }, [searchQuery, faqs]);

  const fetchFaqs = async () => {
    try {
      const response = await axios.get(`${API}/faqs`);
      setFaqs(response.data);
      setFilteredFaqs(response.data);
    } catch (error) {
      console.error("Error fetching FAQs:", error);
    }
  };

  // Group FAQs by category
  const groupedFaqs = filteredFaqs.reduce((acc, faq) => {
    if (!acc[faq.category]) {
      acc[faq.category] = [];
    }
    acc[faq.category].push(faq);
    return acc;
  }, {});

  return (
    <div data-testid="faq-page">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-sky-50 py-16 md:py-20" data-testid="faq-hero">
        <div className="container-custom text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <HelpCircle className="h-4 w-4" />
            Frequently Asked Questions
          </div>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Got Questions? <span className="gradient-text">We Have Answers</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-8">
            Find answers to common questions about solar panel installation, subsidies, 
            maintenance, and more. Can&apos;t find what you&apos;re looking for? Contact us!
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search FAQs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 rounded-full border-slate-200 text-base"
              data-testid="faq-search"
            />
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="section-padding bg-white" data-testid="faq-content">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {Object.entries(groupedFaqs).map(([category, categoryFaqs]) => (
              <div key={category} className="mb-10" data-testid={`faq-category-${category.toLowerCase().replace(/\s+/g, '-')}`}>
                <h2 className="font-heading text-xl md:text-2xl font-bold mb-6 text-primary">
                  {category}
                </h2>
                <Accordion type="single" collapsible className="space-y-3">
                  {categoryFaqs.map((faq) => (
                    <AccordionItem 
                      key={faq.id} 
                      value={faq.id}
                      className="bg-slate-50 rounded-2xl px-6 border-none"
                      data-testid={`faq-item-${faq.id}`}
                    >
                      <AccordionTrigger className="text-left font-medium hover:no-underline py-5">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-5">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}

            {filteredFaqs.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground mb-4">No FAQs found matching your search.</p>
                <Button onClick={() => setSearchQuery("")} variant="outline">
                  Clear Search
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 md:py-20 bg-primary" data-testid="faq-cta">
        <div className="container-custom text-center">
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4">
            Still Have Questions?
          </h2>
          <p className="text-white/80 mb-8 max-w-2xl mx-auto">
            Our solar experts are ready to help. Get in touch for personalized answers and free consultation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" data-testid="faq-contact-cta">
              <Button className="bg-white text-primary hover:bg-white/90 rounded-full px-8 py-4 font-semibold shadow-lg gap-2">
                Contact Us <ArrowRight className="h-4 w-4" />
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
