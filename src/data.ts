/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Experience, Competency, Highlight, Education, Publication } from "./types.js";

export const profileData = {
  name: "Jawwad Baig",
  title: "Enterprise IT Delivery Leader & Systems Planning Analyst",
  nationality: "British National",
  clearance: "BPSS Security Cleared",
  email: "jawwadbaig@gmail.com",
  phone: "07533 927 618",
  location: "United Kingdom",
  github: "https://github.com/jawwadbaig", // Placeholder for interactive link
  linkedin: "https://linkedin.com/in/jawwadbaig", // Placeholder for interactive link
  summary: `Enterprise IT delivery leader, Senior IT Planning Analyst and Systems Analyst with 22+ years of UK experience delivering critical digital services for central government, energy, utilities, transport, retail and major private-sector organisations. As an IT consultant, has moved between project-based engagements and repeatedly delivered complex mobile, web and desktop systems on time. Brings a PhD in Computer Science focused on AI/Natural Language Generation, an MSc in Software Engineering, BPSS clearance and Professional Scrum Master I & II credentials. Combines rigorous systems planning, technical solution design, applied data analysis and governance with calm, accountable delivery leadership across complex stakeholder landscapes. Experienced in leading Agile teams, embedding GDS, WCAG and ITIL standards, modernising legacy platforms, and translating AI/NLG, applied data science and emerging-technology opportunities into practical, secure delivery roadmaps.`,
};

export const competencies: Competency[] = [
  {
    category: "Leadership & Delivery Management",
    items: "delivery governance, operating rhythm, team coaching, capability uplift"
  },
  {
    category: "Senior IT Planning",
    items: "technology roadmaps, prioritisation, dependency mapping, delivery assurance"
  },
  {
    category: "Systems Analysis",
    items: "requirements, process analysis, integration design, data and access controls"
  },
  {
    category: "Technical Solution Design",
    items: "cloud services, APIs, legacy modernisation, resilient service design"
  },
  {
    category: "Governance & Standards",
    items: "GDS, WCAG accessibility, ITIL v3, quality and release controls"
  },
  {
    category: "Agile Delivery",
    items: "Scrum, cross-functional leadership, continuous improvement, risk management"
  },
  {
    category: "Stakeholder Engagement",
    items: "policy, operational, product, UX, test and technical teams"
  },
  {
    category: "AI, Data Science & Forward Planning",
    items: "AI/NLG research insight, data-informed decision-making, digital transformation"
  }
];

export const highlights: Highlight[] = [
  {
    title: "National Procurement Service",
    description: "Delivered Cabinet Office Find a Tender workstreams for a live service supporting 150,000+ buying organisations and 2,200+ daily users."
  },
  {
    title: "Maritime Security Compliance",
    description: "Supported the DfT MASCOM service, recording 800+ maritime activities including 400 inspections in six months."
  },
  {
    title: "Energy Workforce Transformation",
    description: "Delivered Centrica lead-generation mobile capabilities for a field workforce of 20,000 engineers."
  },
  {
    title: "Large-Scale Public Programmes",
    description: "Contributed to SME voucher and apprenticeship funding services designed for national government delivery at scale."
  }
];

export const experiences: Experience[] = [
  {
    id: "exp-cabinet-office",
    employer: "Cabinet Office (GOV.UK)",
    role: "Senior IT Consultant & Solutions Engineer (Systems Analyst)",
    dates: "Jun 2024 - Jun 2026",
    bullets: [
      "Functioned as a Senior Consultant and Technical Lead, translating complex government procurement requirements into secure, high-availability system architecture for the live 'Find a Tender' service, supporting 150,000+ buying organizations and 2,200+ daily users.",
      "Analyzed end-to-end data flows, system integration points, and relational database schemas; engineered high-performance APIs and secure authentication flows (OAuth2/JWT) utilizing .NET Core, React, and PostgreSQL in a cloud-native Azure environment.",
      "Governed code quality and release management standards across cross-functional teams, ensuring all deliverables strictly adhered to GDS (Government Digital Service) standards and WCAG inclusive-design accessibility compliance.",
      "Leveraged PhD-level analytical methodologies to evaluate system telemetry, run diagnostic data analysis, and advise stakeholders on future-state system optimizations, technical roadmaps, and automated reporting frameworks."
    ]
  },
  {
    id: "exp-defra",
    employer: "DEFRA (GOV.UK)",
    role: "Senior IT Planning Consultant & Lead Software Engineer",
    dates: "Nov 2023 - May 2024",
    bullets: [
      "Led systems analysis, software development and IT planning for regulator-facing digital portals, shaping technical solution design, data requirements and delivery plans with multidisciplinary government teams.",
      "Applied GDS standards, WCAG accessibility controls, data-governance considerations and Agile delivery governance to ensure compliant, maintainable and user-centred services.",
      "Brought a research-informed perspective on AI/NLG, applied data science and responsible automation options into forward-looking digital-service planning."
    ]
  },
  {
    id: "exp-asda",
    employer: "ASDA UK",
    role: "Systems Integration & Digital Delivery Lead Engineer",
    dates: "Feb 2023 - Nov 2023",
    bullets: [
      "Led systems and data-integration analysis for migration from legacy Walmart systems to a UK-based data hub, coordinating data quality, mobile, store-scanner and operational implications of the transition.",
      "Delivered Scan & Go mobile application capability across UK ASDA stores, aligning cross-platform service delivery, data integration, quality assurance and operational readiness.",
      "Applied data-led systems thinking to a high-volume retail environment, supporting scalable digital-service delivery and future data-science opportunities."
    ]
  },
  {
    id: "exp-dft",
    employer: "Department for Transport (GOV.UK)",
    role: "Agile Delivery Lead, Systems Analyst & Scrum Master",
    dates: "Sep 2022 - Feb 2023",
    bullets: [
      "Led Agile delivery and systems analysis for MASCOM, a Maritime Security Compliance Management service that recorded 800+ maritime activities and 400 inspections in six months.",
      "Facilitated transparent delivery planning, stakeholder alignment and incremental release assurance while applying GDS and WCAG standards to a security-critical public-sector system."
    ]
  },
  {
    id: "exp-beis",
    employer: "Department for Business, Energy & Industrial Strategy (GOV.UK)",
    role: "Senior IT Systems Consultant & Delivery Lead",
    dates: "May 2022 - Aug 2022",
    bullets: [
      "Supported end-to-end delivery of the Help to Grow SME Voucher Support Scheme, designed to help up to 100,000 SMEs access pre-approved software through vouchers worth up to GBP 5,000.",
      "Converted policy and service requirements into a secure, scalable delivery approach, coordinating data, workflow, cloud-service and assurance considerations across the programme."
    ]
  },
  {
    id: "exp-esfa",
    employer: "Education and Skills Funding Agency (GOV.UK)",
    role: "Senior Systems Design and Development Consultant",
    dates: "Nov 2021 - May 2022",
    bullets: [
      "Delivered work on the live Apprenticeship Funding Levy service, translating complex government funding and eligibility processes into dependable digital workflows.",
      "Applied structured analysis, service design and delivery controls across cloud, data and integration components for a nationally significant funding programme."
    ]
  },
  {
    id: "exp-dfe",
    employer: "Department for Education (GOV.UK)",
    role: "Senior Software Engineer & Agile Delivery Lead",
    dates: "Nov 2020 - Nov 2021",
    bullets: [
      "Led delivery of a multi-academy trust and local-authority platform that provided a single interface for access to millions of student records; the service went live on 6 September 2021.",
      "Shaped systems design spanning data from multiple domains, role-based access, cloud storage, reporting and search; balanced scalability, resilience, low latency and security requirements.",
      "Coached colleagues and steered Agile delivery, helping the team sustain visible priorities, quality standards and fully tested increments."
    ]
  },
  {
    id: "exp-microlise",
    employer: "Microlise",
    role: "Senior Technical Delivery Consultant & Systems Analyst",
    dates: "Sep 2019 - Oct 2020",
    bullets: [
      "Delivered fleet-management web and mobile capabilities used by major UK retailers including Tesco, ASDA and Waitrose, integrating operational workflows with enterprise data services.",
      "Supported Scrum-based delivery management through sprint visibility, design-sprint facilitation, quality reviews, CI/CD controls and continuous improvement."
    ]
  },
  {
    id: "exp-centrica",
    employer: "Centrica",
    role: "Mobile Phone Apps and Full Stack IT Consultant",
    dates: "Sep 2018 - Sep 2019",
    bullets: [
      "Delivered lead-generation mobile applications for a 20,000-engineer field workforce, improving the ability to identify suitable products and book customer appointments in the field.",
      "Introduced design-sprint and mind-mapping techniques to improve stakeholder collaboration, prioritisation and delivery focus across the innovation team."
    ]
  },
  {
    id: "exp-british-gas",
    employer: "British Gas",
    role: "Senior Systems Analyst & Software Engineer",
    dates: "Sep 2017 - Sep 2018",
    bullets: [
      "Delivered a Single Customer View portal for contact-centre colleagues and digital capabilities supporting annual service visits, consolidating customer information into more effective operational workflows.",
      "Contributed to end-to-end delivery in a large enterprise Agile environment, with structured quality, integration and release practices."
    ]
  },
  {
    id: "exp-ebiquity-1",
    employer: "Ebiquity",
    role: "IT Consultant & Front-End Systems Analyst",
    dates: "Apr 2017 - Sep 2017",
    bullets: [
      "Rejoined Ebiquity team, Enhanced the Portfolio+ enterprise platform and embedded modern Agile practices including Scrum, test-driven development, CI/CD, code coverage and peer review."
    ]
  },
  {
    id: "exp-british-gas-2",
    employer: "British Gas",
    role: "Senior Software Engineer & Front-End Systems Analyst",
    dates: "Apr 2016 - Feb 2017",
    bullets: [
      "Delivered Windows Universal applications and responsive web applications for an enterprise energy-services environment, operating within Agile, continuous integration and peer-review controls."
    ]
  },
  {
    id: "exp-ebiquity-2",
    employer: "Ebiquity plc",
    role: "Senior Software Engineer | Developer",
    dates: "Nov 2014 - Mar 2016",
    bullets: [
      "Led development of a digital-media, press and internet-advertising search platform using ElasticSearch across billions of records for global brands including John Lewis, Samsung, Toyota, Audi, Microsoft and eBay.",
      "Resolved legacy-data integration challenges and guided development-team delivery across the platform lifecycle."
    ]
  },
  {
    id: "exp-balfour",
    employer: "Balfour Beatty / Parsons Brinckerhoff",
    role: "Senior Software Engineer & ERP Delivery",
    dates: "Sep 2013 - Nov 2014",
    bullets: [
      "Designed and deployed an ERP system for Lucite International (Mitsubishi Group) covering activity, order, work-plan and payroll tracking; also developed a cross-platform technical solution design framework for the ICT function."
    ]
  },
  {
    id: "exp-g4s",
    employer: "G4S Utility & Services",
    role: "Senior Software Engineer",
    dates: "Oct 2012 - Sep 2013",
    bullets: [
      "Delivered a National Grid web portal integrated with Microsoft Dynamics CRM and contributed to smart-metering and data-capture solutions for British Gas and National Grid."
    ]
  },
  {
    id: "exp-home-group",
    employer: "Home Group Ltd",
    role: "Business Software Developer and Analyst",
    dates: "Sep 2006 - Sep 2012",
    bullets: [
      "Delivered ICT self-service, HR training and information-gathering systems for one of the UK's largest housing associations, supporting 65,000 properties and 4,000+ employees.",
      "Recognised as a Top 5 Employee of the Year nominee for implementing full ITIL infrastructure spanning web security, service management and analytical practice."
    ]
  },
  {
    id: "exp-dp-furniture",
    employer: "DP Furniture Express Ltd",
    role: "Software Engineer & Security Administrator",
    dates: "Dec 2002 - Aug 2006",
    bullets: [
      "Built the early foundations of enterprise systems, application delivery and information-security practice within a UK retail organisation operating 80 stores."
    ]
  }
];

export const educationList: Education[] = [
  {
    degree: "PhD, Computer Science (AI / Natural Language Generation)",
    institution: "University of Aberdeen",
    year: "Completed 2026"
  },
  {
    degree: "MSc, Software Engineering",
    institution: "University of Sunderland, UK"
  },
  {
    degree: "Professional Scrum Master I & II",
    institution: "Scrum.org",
    year: "2015 & 2022"
  },
  {
    degree: "ITIL v3 Foundation Certificate",
    institution: "QA Ltd, Newcastle",
    year: "2009"
  },
  {
    degree: "PRINCE2 Trained",
    institution: "Balfour Beatty / Parsons Brinckerhoff"
  },
  {
    degree: "Additional Microsoft Credentials",
    institution: "MCSD, MCP, Microsoft Specialist",
    year: "2015"
  }
];

export const publications: Publication[] = [
  {
    venue: "ACL 2022",
    title: "First Workshop on Natural Language Generation in Healthcare",
    description: "Research paper accepted exploring NLG systems in medical and care environments."
  },
  {
    venue: "UMAP 2020",
    title: "International UMAP Conference, Italy",
    description: "Research paper accepted: 'A Personalised Intervention Model for Improving the Effectiveness of Driving-Behaviour Apps'."
  }
];

export const environmentTechnologies = [
  {
    category: "Methodology & Governance",
    items: ["GDS Service Standards", "WCAG Accessibility", "ITIL v3", "Agile / Scrum", "PRINCE2", "SDLC", "CI/CD", "Delivery Assurance"]
  },
  {
    category: "Cloud & Databases",
    items: ["Microsoft Azure", "AWS", "Dynamics 365", "SQL Server", "PostgreSQL", "Oracle", "Cosmos DB", "Cloud Storage"]
  },
  {
    category: "Architecture & API",
    items: ["Enterprise APIs", "Integration Design", "Role-Based Access Control", "Data Transformation", "ElasticSearch", "Reporting Engine"]
  },
  {
    category: "Development Frameworks",
    items: ["React", ".NET Core", "C#", "TypeScript", "JavaScript", "Node.js", "Mobile Systems", "Automated Testing"]
  }
];
