import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { 
  Sun, MapPin, Zap, Calendar, ArrowRight, Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const projectTypes = ["All", "Residential", "Commercial", "Industrial", "Government", "Agriculture"];

export default function Portfolio() {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [selectedType, setSelectedType] = useState("All");

  useEffect(() => {
    document.title = "Portfolio - Pushpadeep Global | 100+ Solar Installations in Maharashtra";
    fetchProjects();
  }, []);

  useEffect(() => {
    if (selectedType === "All") {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(p => p.type === selectedType));
    }
  }, [selectedType, projects]);

  const fetchProjects = async () => {
    try {
      const response = await axios.get(`${API}/projects`);
      setProjects(response.data);
      setFilteredProjects(response.data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };

  return (
    <div data-testid="portfolio-page">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 via-white to-sky-50 py-16 md:py-20" data-testid="portfolio-hero">
        <div className="container-custom text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Sun className="h-4 w-4" />
            Our Portfolio
          </div>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            <span className="gradient-text">100+ Successful</span> Solar Installations
          </h1>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto mb-8">
            Browse our portfolio of completed solar projects across Chandrapur, Nagpur, Pune, 
            and other cities in Maharashtra. From residential rooftops to large industrial plants.
          </p>
        </div>
      </section>

      {/* Projects Filter & Grid */}
      <section className="section-padding bg-white" data-testid="portfolio-grid">
        <div className="container-custom">
          {/* Filter */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-10">
            <h2 className="font-heading text-xl md:text-2xl font-bold">
              Completed Projects ({filteredProjects.length})
            </h2>
            <div className="flex items-center gap-3">
              <Filter className="h-5 w-5 text-muted-foreground" />
              <Select value={selectedType} onValueChange={setSelectedType} data-testid="project-filter">
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by Type" />
                </SelectTrigger>
                <SelectContent>
                  {projectTypes.map((type) => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div 
                key={project.id}
                className="project-card group"
                data-testid={`project-card-${project.id}`}
              >
                <div className="relative h-56 overflow-hidden rounded-t-2xl">
                  <img 
                    src={project.image_url}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="project-overlay">
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="font-bold text-lg">{project.title}</p>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="bg-primary text-white text-xs font-medium px-3 py-1 rounded-full">
                      {project.type}
                    </span>
                  </div>
                </div>
                <div className="p-5 bg-white rounded-b-2xl border border-t-0 border-slate-100">
                  <h3 className="font-heading font-bold text-lg mb-3">{project.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Zap className="h-4 w-4" />
                      <span>{project.capacity}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      <span>{project.completed_date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No projects found for the selected filter.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary" data-testid="portfolio-stats">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2">100+</p>
              <p className="text-white/80">Projects Completed</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2">500+</p>
              <p className="text-white/80">kW Installed</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2">7</p>
              <p className="text-white/80">Cities Covered</p>
            </div>
            <div>
              <p className="text-4xl md:text-5xl font-bold mb-2">100%</p>
              <p className="text-white/80">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-slate-50" data-testid="portfolio-cta">
        <div className="container-custom text-center">
          <h2 className="font-heading text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
            Want Your Project Featured Here?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join 100+ happy customers who have made the switch to solar energy. Get started with a free consultation today.
          </p>
          <Link to="/contact" data-testid="portfolio-contact-cta">
            <Button className="btn-primary gap-2">
              Start Your Solar Journey <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
