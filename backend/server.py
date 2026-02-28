from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str

# Inquiry Model
class InquiryCreate(BaseModel):
    name: str
    phone: str
    email: EmailStr
    city: str
    message: Optional[str] = ""

class Inquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: str
    city: str
    message: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    status: str = "new"

# Testimonial Model
class Testimonial(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    name: str
    location: str
    rating: int
    review: str
    project_type: str
    image_url: Optional[str] = None

# Project Model
class Project(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    title: str
    location: str
    capacity: str
    type: str
    description: str
    image_url: str
    completed_date: str

# Blog Post Model
class BlogPost(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    title: str
    slug: str
    excerpt: str
    content: str
    image_url: str
    category: str
    published_date: str
    author: str

# FAQ Model
class FAQ(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str
    question: str
    answer: str
    category: str

# Sample Data
TESTIMONIALS = [
    {"id": "1", "name": "Rajesh Sharma", "location": "Chandrapur", "rating": 5, "review": "Excellent service! Our electricity bills reduced by 90%. The team completed the installation in just 2 days.", "project_type": "Residential", "image_url": None},
    {"id": "2", "name": "Priya Industries", "location": "Nagpur", "rating": 5, "review": "Professional team, quality panels, and great after-sales support. Highly recommend for industrial projects.", "project_type": "Industrial", "image_url": None},
    {"id": "3", "name": "Dr. Amit Patel", "location": "Pune", "rating": 5, "review": "The subsidy process was handled smoothly. Very knowledgeable team about government schemes.", "project_type": "Residential", "image_url": None},
    {"id": "4", "name": "Wardha Co-operative Bank", "location": "Wardha", "rating": 5, "review": "Trusted partner for our commercial solar project. On-time delivery and excellent quality.", "project_type": "Commercial", "image_url": None},
    {"id": "5", "name": "Kisan Agro Farm", "location": "Amravati", "rating": 5, "review": "Solar water pump transformed our irrigation. Saving Rs 50,000 annually on diesel costs.", "project_type": "Agriculture", "image_url": None},
    {"id": "6", "name": "Sanjay Deshmukh", "location": "Yavatmal", "rating": 5, "review": "From survey to installation, everything was handled professionally. Great experience!", "project_type": "Residential", "image_url": None},
]

PROJECTS = [
    {"id": "1", "title": "Residential Rooftop - Sharma House", "location": "Chandrapur", "capacity": "5 kW", "type": "Residential", "description": "Complete rooftop solar installation with net metering setup", "image_url": "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600", "completed_date": "2024-08"},
    {"id": "2", "title": "Industrial Solar Plant - Priya Industries", "location": "Nagpur", "capacity": "100 kW", "type": "Industrial", "description": "Large-scale industrial solar EPC project with battery storage", "image_url": "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600", "completed_date": "2024-06"},
    {"id": "3", "title": "Government School Solar Project", "location": "Bhandara", "capacity": "25 kW", "type": "Government", "description": "Solar installation under PM Surya Ghar Yojana for government schools", "image_url": "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600", "completed_date": "2024-09"},
    {"id": "4", "title": "Commercial Complex - Wardha Mall", "location": "Wardha", "capacity": "50 kW", "type": "Commercial", "description": "Commercial rooftop installation with monitoring system", "image_url": "https://images.unsplash.com/photo-1559302504-64aae6ca6b6d?w=600", "completed_date": "2024-07"},
    {"id": "5", "title": "Solar Water Pump - Kisan Farm", "location": "Amravati", "capacity": "7.5 HP", "type": "Agriculture", "description": "Solar-powered agricultural water pumping system", "image_url": "https://images.unsplash.com/photo-1595437193398-f24279553f4f?w=600", "completed_date": "2024-05"},
    {"id": "6", "title": "Hospital Solar Project", "location": "Pune", "capacity": "75 kW", "type": "Commercial", "description": "Critical power backup with solar for healthcare facility", "image_url": "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=600", "completed_date": "2024-10"},
]

BLOG_POSTS = [
    {
        "id": "1",
        "title": "PM Surya Ghar Muft Bijli Yojana 2024 - Complete Guide",
        "slug": "pm-surya-ghar-muft-bijli-yojana-guide",
        "excerpt": "Learn how to get Rs 78,000 subsidy for rooftop solar under PM Surya Ghar scheme. Complete application process explained.",
        "content": """<h2>What is PM Surya Ghar Muft Bijli Yojana?</h2>
<p>PM Surya Ghar Muft Bijli Yojana is a revolutionary scheme launched by the Government of India to promote rooftop solar adoption. Under this scheme, households can get up to Rs 78,000 subsidy for installing rooftop solar panels.</p>

<h2>Subsidy Details</h2>
<ul>
<li>Up to 3 kW: Rs 30,000 per kW (Max Rs 78,000)</li>
<li>Above 3 kW: Rs 18,000 per kW</li>
<li>Maximum subsidy: Rs 78,000</li>
</ul>

<h2>Eligibility Criteria</h2>
<ul>
<li>Indian citizen with valid electricity connection</li>
<li>Ownership of residential premises</li>
<li>Adequate roof space for solar installation</li>
</ul>

<h2>How to Apply?</h2>
<ol>
<li>Visit the official PM Surya Ghar portal</li>
<li>Register with your electricity consumer number</li>
<li>Select a registered vendor like Pushpadeep Global</li>
<li>Get installation completed</li>
<li>Receive subsidy directly in bank account</li>
</ol>

<p>Contact Pushpadeep Global Trade and Services for hassle-free installation and subsidy assistance.</p>""",
        "image_url": "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600",
        "category": "Government Schemes",
        "published_date": "2024-11-15",
        "author": "Pushpadeep Global"
    },
    {
        "id": "2",
        "title": "KUSUM Yojana - Solar for Agriculture in Maharashtra",
        "slug": "kusum-yojana-solar-agriculture-maharashtra",
        "excerpt": "KUSUM scheme offers 90% subsidy on solar pumps for farmers. Learn how Maharashtra farmers can benefit from this scheme.",
        "content": """<h2>PM-KUSUM Yojana Overview</h2>
<p>Pradhan Mantri Kisan Urja Suraksha evam Utthaan Mahabhiyan (PM-KUSUM) is designed to help farmers reduce irrigation costs through solar energy.</p>

<h2>Components of KUSUM</h2>
<ul>
<li>Component A: 10,000 MW of decentralized ground/stilt mounted solar plants</li>
<li>Component B: Installation of 20 lakh standalone solar pumps</li>
<li>Component C: Solarization of 15 lakh grid-connected agriculture pumps</li>
</ul>

<h2>Subsidy Structure</h2>
<ul>
<li>Central Government: 30%</li>
<li>State Government: 30%</li>
<li>Farmer: Only 40% (loan available)</li>
</ul>

<h2>Benefits for Maharashtra Farmers</h2>
<ul>
<li>Reduce diesel costs by Rs 50,000+ annually</li>
<li>Sell excess power to MSEDCL</li>
<li>Reliable irrigation during power cuts</li>
</ul>

<p>Pushpadeep Global is an authorized KUSUM scheme installer in Maharashtra.</p>""",
        "image_url": "https://images.unsplash.com/photo-1595437193398-f24279553f4f?w=600",
        "category": "Government Schemes",
        "published_date": "2024-10-20",
        "author": "Pushpadeep Global"
    },
    {
        "id": "3",
        "title": "Maharashtra Solar Policy 2024 - Benefits for Industries",
        "slug": "maharashtra-solar-policy-2024-industries",
        "excerpt": "Maharashtra's new solar policy offers attractive incentives for industrial and commercial solar installations. Learn more.",
        "content": """<h2>Maharashtra Solar Policy Highlights</h2>
<p>Maharashtra has introduced progressive policies to encourage solar adoption in the industrial and commercial sectors.</p>

<h2>Key Benefits</h2>
<ul>
<li>Net metering up to 1 MW capacity</li>
<li>Banking facility for excess generation</li>
<li>Open access for captive solar plants</li>
<li>Electricity duty exemption</li>
</ul>

<h2>MSEDCL Support</h2>
<ul>
<li>Fast-track approvals for rooftop solar</li>
<li>Simplified net metering process</li>
<li>Technical support for grid connectivity</li>
</ul>

<h2>ROI for Industries</h2>
<p>Industries can expect:</p>
<ul>
<li>Payback period: 3-4 years</li>
<li>25-year savings: Rs 50+ Lakhs (for 100 kW system)</li>
<li>Carbon credit benefits</li>
</ul>

<p>Contact Pushpadeep Global for industrial solar consultation in Maharashtra.</p>""",
        "image_url": "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600",
        "category": "Industry News",
        "published_date": "2024-09-10",
        "author": "Pushpadeep Global"
    },
    {
        "id": "4",
        "title": "How to Choose the Right Solar Panel for Your Home",
        "slug": "choose-right-solar-panel-home",
        "excerpt": "Confused about solar panel types? This guide helps you choose between monocrystalline, polycrystalline, and bifacial panels.",
        "content": """<h2>Types of Solar Panels</h2>

<h3>1. Monocrystalline Panels</h3>
<ul>
<li>Efficiency: 20-22%</li>
<li>Best for: Limited roof space</li>
<li>Lifespan: 25+ years</li>
<li>Cost: Higher but better ROI</li>
</ul>

<h3>2. Polycrystalline Panels</h3>
<ul>
<li>Efficiency: 15-17%</li>
<li>Best for: Budget-conscious buyers</li>
<li>Lifespan: 25 years</li>
<li>Cost: Economical choice</li>
</ul>

<h3>3. Bifacial Panels</h3>
<ul>
<li>Efficiency: 22-25%</li>
<li>Best for: Ground-mounted installations</li>
<li>Feature: Generates power from both sides</li>
</ul>

<h2>Our Recommendation</h2>
<p>For residential rooftops in Maharashtra, we recommend monocrystalline panels from tier-1 manufacturers like Tata, Adani, or Waaree for best performance and warranty.</p>

<p>Get a free consultation from Pushpadeep Global to find the perfect panel for your home.</p>""",
        "image_url": "https://images.unsplash.com/photo-1559079680-d7d0f01f7cfd?w=600",
        "category": "Solar Education",
        "published_date": "2024-08-25",
        "author": "Pushpadeep Global"
    },
]

FAQS = [
    {"id": "1", "question": "What is the cost of a 3 kW solar system in Maharashtra?", "answer": "A 3 kW solar system costs approximately Rs 1,50,000 to Rs 1,80,000 before subsidy. After PM Surya Ghar subsidy of Rs 78,000, your net cost is around Rs 72,000 to Rs 1,00,000.", "category": "Pricing"},
    {"id": "2", "question": "How much subsidy can I get under PM Surya Ghar Yojana?", "answer": "You can get up to Rs 78,000 subsidy for systems up to 3 kW. For systems above 3 kW, you get Rs 18,000 per additional kW, up to a maximum of Rs 78,000 total.", "category": "Subsidy"},
    {"id": "3", "question": "How long does solar panel installation take?", "answer": "Residential installations typically take 1-2 days. Commercial and industrial projects may take 1-2 weeks depending on system size. We ensure minimal disruption to your daily routine.", "category": "Installation"},
    {"id": "4", "question": "What is the warranty on solar panels?", "answer": "We provide 25-year performance warranty on solar panels and 5-year warranty on inverters. Additionally, we offer optional AMC (Annual Maintenance Contract) for hassle-free operation.", "category": "Warranty"},
    {"id": "5", "question": "Do solar panels work during monsoon or cloudy days?", "answer": "Yes, solar panels generate electricity even on cloudy days, though at reduced efficiency (10-25% of peak). Our systems are designed to maximize generation throughout the year.", "category": "Performance"},
    {"id": "6", "question": "What is net metering and how does it work?", "answer": "Net metering allows you to export excess solar power to the grid. Your meter runs backward when exporting, reducing your electricity bill. At month-end, you pay only for net consumption.", "category": "Technical"},
    {"id": "7", "question": "Do you provide maintenance services?", "answer": "Yes, we provide comprehensive O&M (Operation & Maintenance) services including panel cleaning, inverter checkups, and performance monitoring. Our AMC plans start from Rs 5,000/year.", "category": "Maintenance"},
    {"id": "8", "question": "What is the lifespan of solar panels?", "answer": "Quality solar panels last 25-30 years with minimal degradation. Our panels guarantee 90% performance after 10 years and 80% after 25 years.", "category": "Performance"},
    {"id": "9", "question": "Can I install solar on a rented property?", "answer": "Solar installation on rented properties requires landlord consent. Net metering must be in the electricity account holder's name. We can help facilitate discussions with property owners.", "category": "Installation"},
    {"id": "10", "question": "What documents are needed for solar installation?", "answer": "You need: electricity bill copy, Aadhaar card, property documents, bank details (for subsidy), and passport-size photos. We assist with all documentation and approvals.", "category": "Documentation"},
]

# Routes
@api_router.get("/")
async def root():
    return {"message": "Pushpadeep Global Trade and Services API"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    _ = await db.status_checks.insert_one(doc)
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks

# Inquiry endpoints
@api_router.post("/inquiries", response_model=Inquiry)
async def create_inquiry(input: InquiryCreate):
    inquiry_dict = input.model_dump()
    inquiry_obj = Inquiry(**inquiry_dict)
    doc = inquiry_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    _ = await db.inquiries.insert_one(doc)
    return inquiry_obj

@api_router.get("/inquiries", response_model=List[Inquiry])
async def get_inquiries():
    inquiries = await db.inquiries.find({}, {"_id": 0}).to_list(1000)
    for inquiry in inquiries:
        if isinstance(inquiry.get('timestamp'), str):
            inquiry['timestamp'] = datetime.fromisoformat(inquiry['timestamp'])
    return inquiries

# Testimonials endpoint
@api_router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    return TESTIMONIALS

# Projects endpoint
@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    return PROJECTS

# Blog endpoints
@api_router.get("/blog", response_model=List[BlogPost])
async def get_blog_posts():
    return BLOG_POSTS

@api_router.get("/blog/{slug}", response_model=BlogPost)
async def get_blog_post(slug: str):
    for post in BLOG_POSTS:
        if post["slug"] == slug:
            return post
    raise HTTPException(status_code=404, detail="Blog post not found")

# FAQ endpoint
@api_router.get("/faqs", response_model=List[FAQ])
async def get_faqs():
    return FAQS

# Services data endpoint
@api_router.get("/services")
async def get_services():
    return {
        "services": [
            {"id": "residential", "title": "Residential Solar Installation", "description": "Complete rooftop solar solutions for homes with net metering setup", "icon": "Home"},
            {"id": "commercial", "title": "Commercial Solar Solutions", "description": "Solar systems for offices, malls, hospitals, and commercial buildings", "icon": "Building2"},
            {"id": "industrial", "title": "Industrial Solar Projects", "description": "Large-scale solar EPC projects for factories and industrial units", "icon": "Factory"},
            {"id": "epc", "title": "Solar EPC Services", "description": "End-to-end Engineering, Procurement, and Construction services", "icon": "Wrench"},
            {"id": "rooftop", "title": "Rooftop Solar Systems", "description": "On-grid, off-grid, and hybrid rooftop solar installations", "icon": "Sun"},
            {"id": "maintenance", "title": "Solar Panel Maintenance & AMC", "description": "Regular maintenance, cleaning, and performance monitoring", "icon": "Settings"},
            {"id": "government", "title": "Government Tender Execution", "description": "Experienced in executing solar projects under government tenders", "icon": "FileText"},
        ]
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
