import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CITIES = [
  "Chandrapur",
  "Nagpur",
  "Pune",
];

export default function InquiryForm({ compact = false }) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCityChange = (value) => {
    setFormData({ ...formData, city: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.email || !formData.city) {
      toast.error("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      await axios.post(`${API}/inquiries`, formData);
      toast.success("Inquiry submitted successfully! We will contact you soon.");
      setFormData({ name: "", phone: "", email: "", city: "", message: "" });
    } catch (error) {
      console.error("Error submitting inquiry:", error);
      toast.error("Failed to submit inquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (compact) {
    return (
      <form onSubmit={handleSubmit} className="space-y-3" data-testid="inquiry-form-compact">
        <Input
          name="name"
          placeholder="Your Name *"
          value={formData.name}
          onChange={handleChange}
          className="input-field h-10"
          required
          data-testid="input-name"
        />
        <Input
          name="phone"
          type="tel"
          placeholder="Phone Number *"
          value={formData.phone}
          onChange={handleChange}
          className="input-field h-10"
          required
          data-testid="input-phone"
        />
        <Select value={formData.city} onValueChange={handleCityChange} data-testid="select-city">
          <SelectTrigger className="input-field h-10">
            <SelectValue placeholder="Select City *" />
          </SelectTrigger>
          <SelectContent>
            {CITIES.map((city) => (
              <SelectItem key={city} value={city}>{city}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button 
          type="submit" 
          className="btn-cta w-full h-10" 
          disabled={loading}
          data-testid="submit-inquiry"
        >
          {loading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <>Get Quote <Send className="h-4 w-4 ml-2" /></>
          )}
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" data-testid="inquiry-form">
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          name="name"
          placeholder="Your Name *"
          value={formData.name}
          onChange={handleChange}
          className="input-field"
          required
          data-testid="input-name-full"
        />
        <Input
          name="phone"
          type="tel"
          placeholder="Phone Number *"
          value={formData.phone}
          onChange={handleChange}
          className="input-field"
          required
          data-testid="input-phone-full"
        />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          name="email"
          type="email"
          placeholder="Email Address *"
          value={formData.email}
          onChange={handleChange}
          className="input-field"
          required
          data-testid="input-email-full"
        />
        <Select value={formData.city} onValueChange={handleCityChange} data-testid="select-city-full">
          <SelectTrigger className="input-field">
            <SelectValue placeholder="Select City *" />
          </SelectTrigger>
          <SelectContent>
            {CITIES.map((city) => (
              <SelectItem key={city} value={city}>{city}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Textarea
        name="message"
        placeholder="Your Message (Optional)"
        value={formData.message}
        onChange={handleChange}
        className="input-field min-h-[100px]"
        data-testid="input-message-full"
      />
      <Button 
        type="submit" 
        className="btn-cta w-full" 
        disabled={loading}
        data-testid="submit-inquiry-full"
      >
        {loading ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <>Submit Inquiry <Send className="h-4 w-4 ml-2" /></>
        )}
      </Button>
    </form>
  );
}
