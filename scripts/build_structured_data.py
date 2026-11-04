import json
import re
from pathlib import Path
from bs4 import BeautifulSoup

WORKSPACE = Path(r"g:\law website")
DATA_DIR = WORKSPACE / "data"
HTML_DIR = DATA_DIR / "raw_html"
IMG_DIR = WORKSPACE / "images"

# Load media manifest
with open(DATA_DIR / "images_manifest.json", encoding="utf-8") as f:
    images_manifest = json.load(f)

# Build Team JSON
team_members = [
    {
        "name": "Robert Kirunda",
        "role": "Managing Partner",
        "image_file": "1-2.png",
        "image_path": str(IMG_DIR / "1-2.png"),
        "original_url": "http://kirundaco.com/wp-content/uploads/2026/01/1-2.png",
        "is_leadership": True,
        "bio": "Founding Partner and Managing Partner leading practice strategies across tax law, dispute resolution, advisory, and corporate structuring."
    },
    {
        "name": "Muziki Moses",
        "role": "Senior Associate",
        "image_file": "3.png",
        "image_path": str(IMG_DIR / "3.png"),
        "original_url": "http://kirundaco.com/wp-content/uploads/2026/09/3.png",
        "is_leadership": False,
        "bio": "Senior Associate specializing in litigation, commercial disputes, and client advocacy."
    },
    {
        "name": "Olga Karungi",
        "role": "Associate",
        "image_file": "2.png",
        "image_path": str(IMG_DIR / "2.png"),
        "original_url": "http://kirundaco.com/wp-content/uploads/2026/09/2.png",
        "is_leadership": False,
        "bio": "Associate specializing in advisory, science & technology, tax law, and intellectual property."
    },
    {
        "name": "Lillian Drabo",
        "role": "Special Counsel",
        "image_file": "4.png",
        "image_path": str(IMG_DIR / "4.png"),
        "original_url": "http://kirundaco.com/wp-content/uploads/2026/09/4.png",
        "is_leadership": True,
        "bio": "Special Counsel offering high-level strategic guidance on regulatory compliance, governance, and institutional matters."
    },
    {
        "name": "Ntende J Daniel",
        "role": "Associate",
        "image_file": "8.png",
        "image_path": str(IMG_DIR / "8.png"),
        "original_url": "http://kirundaco.com/wp-content/uploads/2026/09/8.png",
        "is_leadership": False,
        "bio": "Associate handling research, commercial drafting, and regulatory affairs."
    },
    {
        "name": "Mawanda Michelle",
        "role": "Associate",
        "image_file": "9.png",
        "image_path": str(IMG_DIR / "9.png"),
        "original_url": "http://kirundaco.com/wp-content/uploads/2026/09/9.png",
        "is_leadership": False,
        "bio": "Associate focused on corporate commercial legal services and dispute management."
    },
    {
        "name": "Mwondha Dean Micheal",
        "role": "Associate",
        "image_file": "11.png",
        "image_path": str(IMG_DIR / "11.png"),
        "original_url": "http://kirundaco.com/wp-content/uploads/2026/09/11.png",
        "is_leadership": False,
        "bio": "Associate supporting commercial litigation, intellectual property, and client advisory."
    },
    {
        "name": "David Okello Owiny",
        "role": "Associate",
        "image_file": "10.png",
        "image_path": str(IMG_DIR / "10.png"),
        "original_url": "http://kirundaco.com/wp-content/uploads/2026/09/10.png",
        "is_leadership": False,
        "bio": "Associate engaged in dispute resolution, legal drafting, and client representation."
    },
    {
        "name": "Kamanyire Muhamad",
        "role": "Administrator",
        "image_file": "5.png",
        "image_path": str(IMG_DIR / "5.png"),
        "original_url": "http://kirundaco.com/wp-content/uploads/2026/09/5.png",
        "is_leadership": False,
        "bio": "Practice administration, operations, and client service management."
    },
    {
        "name": "Bridget Paaya",
        "role": "Administrator",
        "image_file": "7.png",
        "image_path": str(IMG_DIR / "7.png"),
        "original_url": "http://kirundaco.com/wp-content/uploads/2026/09/7.png",
        "is_leadership": False,
        "bio": "Practice administration, firm communications, and operational logistics."
    }
]

with open(DATA_DIR / "team.json", "w", encoding="utf-8") as f:
    json.dump(team_members, f, indent=2, ensure_ascii=False)

# Build Practice Areas JSON
practice_areas = [
    {
        "title": "Tax Law Practice",
        "slug": "tax-law-practice-kirunda",
        "tagline": "We are not just advisors, we are tax legal strategists.",
        "description": "Our Tax Practice delivers a comprehensive range of services to corporations, financial institutions, regulators, and individuals, supporting compliance, planning, and dispute resolution across diverse sectors.",
        "focus_areas": [
            "Tax planning and structuring",
            "National and international tax compliance",
            "Transfer pricing and cross-border taxation",
            "Tax audits and investigations",
            "Tax dispute resolution (appeals, tribunal, courtroom litigation)",
            "Indirect taxes (VAT, customs, excise)",
            "Sector-specific tax advisory (energy, telecom, banking, real estate)"
        ],
        "lead_contacts": ["Robert Kirunda", "Olga Karungi"]
    },
    {
        "title": "Science & Tech",
        "slug": "science-tech-kirunda",
        "tagline": "We are not just counsel, we are innovation partners.",
        "description": "Our Science & Technology Practice advises innovators, startups, corporates, and institutions on data, digital transformation, emerging technologies, and regulatory compliance.",
        "focus_areas": [
            "Data protection and privacy compliance",
            "Emerging technology (Artificial Intelligence, blockchain, IoT)",
            "Fintech and digital financial services regulation",
            "Cybersecurity compliance and risk management",
            "E-commerce, digital platforms, and software licensing",
            "Telecommunications regulation and spectrum management"
        ],
        "lead_contacts": ["Robert Kirunda", "Olga Karungi"]
    },
    {
        "title": "Dispute Resolution",
        "slug": "disputes-kirunda",
        "tagline": "We are not just litigators, we are dispute strategists.",
        "description": "Our Disputes Practice provides strategic representation to corporations, institutions, and individuals in courtroom litigation, international arbitration, negotiation, and alternative dispute resolution across multiple industries.",
        "focus_areas": [
            "Courtroom litigation across appellate and supreme courts",
            "International commercial and investment arbitration",
            "Strategic commercial dispute negotiation",
            "Mediation & Alternative Dispute Resolution (ADR)",
            "Dispute Adjudication Boards (DABs)",
            "Ombudsman and administrative reviews"
        ],
        "lead_contacts": ["Robert Kirunda", "Olga Karungi"]
    },
    {
        "title": "Intellectual Property Agents",
        "slug": "ip-agents-kirunda",
        "tagline": "We are not just agents, we are brand guardians.",
        "description": "Our Intellectual Property Practice supports creators, brands, and businesses in protecting, managing, enforcing, and commercialising their intellectual property rights.",
        "focus_areas": [
            "Trademark registration, portfolio management, and defense",
            "Patent filings, industrial designs, and utility models",
            "Copyright advisory, licensing, and enforcement",
            "IP portfolio audits, valuation, and commercialization",
            "Anti-counterfeiting operations and brand enforcement",
            "Technology transfer agreements and trade secrets"
        ],
        "lead_contacts": ["Robert Kirunda", "Olga Karungi"]
    },
    {
        "title": "Corporate Advisory & Commercial Law",
        "slug": "advisory-kirunda",
        "tagline": "We are not just advisors, we are growth partners.",
        "description": "Our Advisory Practice offers practical and strategic legal guidance to businesses, investors, and individuals navigating risk, growth, governance, and regulatory complexity.",
        "focus_areas": [
            "Corporate and commercial legal advisory",
            "Regulatory compliance and statutory filings",
            "Risk management and corporate governance",
            "Business structuring, reorganizations, and joint ventures",
            "Transactional support, mergers and acquisitions",
            "Commercial contracts, vendor agreements, and governance audits"
        ],
        "lead_contacts": ["Robert Kirunda", "Olga Karungi"]
    },
    {
        "title": "Construction & Infrastructure Law",
        "slug": "construction-kirunda",
        "tagline": "We are not just advisors, we are project partners.",
        "description": "Our Construction Practice provides end-to-end legal support to developers, contractors, financiers, and consultants, from project structuring to completion and dispute resolution.",
        "focus_areas": [
            "Project structuring, procurement, and tendering",
            "FIDIC contracts drafting, vetting, and administration",
            "Regulatory approvals, environmental licensing, and compliance",
            "Construction disputes, claims management, and arbitration",
            "Project finance and contractor security documentation",
            "Public procurement advisory"
        ],
        "lead_contacts": ["Robert Kirunda", "Olga Karungi"]
    },
    {
        "title": "Projects & Infrastructure (PPPs)",
        "slug": "projects-infrastructure",
        "tagline": "Advancing vital regional infrastructure through robust legal frameworks.",
        "description": "We advise clients across the entire project lifecycle from structuring and financing to implementation and operation. Our team has extensive experience in public-private partnerships (PPPs), energy, transport, construction, and social infrastructure projects.",
        "focus_areas": [
            "Public-Private Partnerships (PPPs)",
            "Project Structuring and Development",
            "Cross-border Infrastructure corridors",
            "Energy, power purchase agreements (PPAs), and renewables",
            "Transport infrastructure (roads, rail, ports, airports)",
            "Social infrastructure development"
        ],
        "lead_contacts": ["Francis Gimara, S.C., MCIArb", "Judith Maryanne Aboto", "Dr. Henry M. Onoria", "Eliezer Edwin Ayebare"]
    },
    {
        "title": "EAC Regional Integration Law",
        "slug": "regional-integration",
        "tagline": "Navigating cross-border trade, investment, and treaties across East Africa.",
        "description": "Our East Africa Regional Integration Law Practice provides specialized legal advisory services focused on cross-border trade, investment, and regulatory matters within the East African Community (EAC). We assist governments, corporations, financial institutions, and investors in navigating the legal and regulatory frameworks that underpin regional integration.",
        "focus_areas": [
            "Cross-border trade and intra-regional investment",
            "Regional taxation harmonisation",
            "Regional competition law enforcement",
            "Customs, non-tariff barriers, and trade facilitation",
            "EAC Treaty interpretation and dispute mechanisms",
            "Movement of services, capital, and labor"
        ],
        "lead_contacts": ["Dr. Henry Onoria", "Francis Gimara, SC", "Lastone Gulume", "Judith Maryanne Aboto"]
    },
    {
        "title": "Mediation & Alternative Dispute Resolution",
        "slug": "mediation",
        "tagline": "Rooted in Our Culture of Dialogue and Respect.",
        "description": "We combine deep understanding of local and international dispute resolution practices with a practical, solutions-oriented methodology. We also provide certified mediation training.",
        "focus_areas": [
            "Commercial mediation and conflict resolution",
            "Multi-party institutional disputes",
            "Court-annexed and private mediation sessions",
            "Mediation training and institutional capacity building",
            "Peaceful settlements and non-adversarial resolution"
        ],
        "lead_contacts": ["Robert Kirunda"]
    }
]

with open(DATA_DIR / "practice_areas.json", "w", encoding="utf-8") as f:
    json.dump(practice_areas, f, indent=2, ensure_ascii=False)

# Build Firm Profile & Brand Identity JSON
brand_identity = {
    "firm_name": "Kirunda & Co. Advocates",
    "short_name": "Kirunda & Co.",
    "slogan": "What we do best / We move with you!",
    "established": "Kampala, Uganda",
    "description": "Kirunda & Co. Advocates is a premier Ugandan commercial law firm providing strategic legal counsel, tax law expertise, dispute resolution, science & tech advisory, construction law, and East African regional integration services.",
    "core_values": [
        "Relationship-Based Service",
        "Adaptability",
        "Commercial Awareness & Technical Precision",
        "Practical Judgment"
    ],
    "contact": {
        "phone": "+256 41 4255656",
        "phone_local": "041 4255656",
        "email": "info@kirundaco.com",
        "physical_address": "Suite 5, Plots 5, 7 Coral Cres, Kampala, Uganda",
        "postal_address": "P. O. Box 27108 Kampala, Uganda",
        "website": "http://kirundaco.com",
        "social": {
            "x_twitter": "https://x.com/kirundaco",
            "linkedin": "https://linkedin.com/company/kirunda-co-advocates"
        }
    },
    "logos": [
        {
            "name": "Black & White Primary Logo",
            "file": "cropped-Kirunda-Co.-logo-black-and-white.pdf.png",
            "path": str(IMG_DIR / "cropped-Kirunda-Co.-logo-black-and-white.pdf.png")
        }
    ]
}

with open(DATA_DIR / "brand_identity.json", "w", encoding="utf-8") as f:
    json.dump(brand_identity, f, indent=2, ensure_ascii=False)

print("Successfully built:")
print(f"  - {DATA_DIR / 'team.json'} ({len(team_members)} members)")
print(f"  - {DATA_DIR / 'practice_areas.json'} ({len(practice_areas)} practice areas)")
print(f"  - {DATA_DIR / 'brand_identity.json'}")

