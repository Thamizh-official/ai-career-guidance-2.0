// AURA AI Career Guidance System - Core Datasets

// Hierarchical Educational Qualifications Mapping
const qualificationsData = {
  "10th": {
    name: "10th Standard / SSLC",
    level: 1,
    nextOptions: ["12th Science", "12th Commerce", "12th Arts", "Diploma in Engineering", "ITI Certification"]
  },
  "12th Science": {
    name: "12th Science (HSC)",
    level: 2,
    nextOptions: ["B.E. / B.Tech Computer Science", "B.E. Mechanical", "B.E. Civil", "B.Sc Physics", "B.Sc Biotechnology", "MBBS / BDS"]
  },
  "12th Commerce": {
    name: "12th Commerce (HSC)",
    level: 2,
    nextOptions: ["B.Com (General)", "BBA (Management)", "CA Foundation (Chartered Accountancy)", "B.Sc Economics"]
  },
  "12th Arts": {
    name: "12th Arts (HSC)",
    level: 2,
    nextOptions: ["B.A. English Lit", "B.A. Journalism", "B.FA (Fine Arts)", "B.Sc Visual Communication", "Integrated Law (BA LLB)"]
  },
  "Diploma": {
    name: "Diploma in Engineering",
    level: 2,
    nextOptions: ["B.E. / B.Tech (Lateral Entry)", "Associate Technical Roles"]
  },
  "UG": {
    name: "Undergraduate Degree (UG)",
    level: 3,
    nextOptions: ["Postgraduate Degree (PG)", "M.Sc", "M.Tech", "MBA", "Corporate Specialist Jobs"]
  },
  "PG": {
    name: "Postgraduate Degree (PG)",
    level: 4,
    nextOptions: ["PhD Research", "Senior Executive Roles", "University Lecturer Roles"]
  },
  "PhD": {
    name: "Doctor of Philosophy (PhD)",
    level: 5,
    nextOptions: ["Post-Doc Fellowship", "Professor / Academic Dean", "Principal Scientist", "R&D Lead"]
  }
};

// Global Comprehensive Courses Catalog (World-wide Courses Roadmap)
const coursesCatalog = {
  "after10th": [
    {
        "name": "12th Science Stream (Maths & Bio)",
        "duration": "2 Years",
        "description": "Basic foundation in Physics, Chemistry, Mathematics, and Biology. Gateway to Engineering, Medicine, Biotech, and Allied Sciences.",
        "careers": [
            "Software Engineer",
            "Doctor",
            "Mechanical Engineer",
            "Biotech Analyst"
        ],
        "skills": [
            "Analytical Skills",
            "Mathematics",
            "Science Labs",
            "Logical Thinking"
        ],
        "subjects": [
            "Physics I & II",
            "Chemistry I & II",
            "Mathematics I & II",
            "Biology (Botany & Zoology)",
            "Computer Foundations"
        ]
    },
    {
        "name": "12th Commerce Stream (Accountancy & Business)",
        "duration": "2 Years",
        "description": "Basic foundation in Accountancy, Economics, Business Studies, and Commercial Math. Gateway to Banking, Finance, CA, and Management.",
        "careers": [
            "Chartered Accountant (CA)",
            "Financial Analyst",
            "Corporate Lawyer",
            "Investment Banker"
        ],
        "skills": [
            "Accounting",
            "Financial Analysis",
            "Economics",
            "Taxation"
        ],
        "subjects": [
            "Accountancy",
            "Business Studies",
            "Macro & Micro Economics",
            "Business Mathematics",
            "Commercial Law"
        ]
    },
    {
        "name": "12th Arts & Humanities Stream",
        "duration": "2 Years",
        "description": "Basic foundation in History, Geography, Political Science, Sociology, and Literature. Gateway to Journalism, Fine Arts, Design, Law, and Public Policy.",
        "careers": [
            "Corporate Lawyer",
            "Digital Journalist",
            "UI/UX Designer",
            "Policy Analyst"
        ],
        "skills": [
            "Creative Writing",
            "Communication",
            "Critical Thinking",
            "History Research"
        ],
        "subjects": [
            "World History",
            "Political Science",
            "Geography",
            "English Literature",
            "Sociology Principles"
        ]
    },
    {
        "name": "12th Vocational & Agriculture Stream",
        "duration": "2 Years",
        "description": "Basic foundation in vocational trades, agricultural sciences, farm management, and applied technology.",
        "careers": [
            "Junior Agronomist",
            "Farm Technical Supervisor",
            "Vocational Assistant"
        ],
        "skills": [
            "Soil Testing",
            "Troubleshooting",
            "Practical Hand Operations",
            "Teamwork"
        ],
        "subjects": [
            "Agricultural Science",
            "Farm Management",
            "Soil & Crop Chemistry",
            "Vocational Technology",
            "Basic Business Operations"
        ]
    },
    {
        "name": "Diploma in Engineering (3-Year Polytechnic Stream)",
        "duration": "3 Years",
        "description": "Comprehensive 3-year technical polytechnic diploma after 10th. Covers core engineering sciences, practical workshop training, and direct 2nd-year Lateral Entry into B.E. / B.Tech degrees.",
        "careers": [
            "Junior Engineer",
            "Engineering Technician",
            "CAD Specialist",
            "Technical Supervisor"
        ],
        "skills": [
            "CAD Modeling",
            "Circuit Design",
            "Workshop Tools",
            "Troubleshooting",
            "Mathematics"
        ],
        "subjects": [
            "Engineering Mathematics",
            "Engineering Physics",
            "Workshop Practice",
            "Computer Programming Basics",
            "Engineering Graphics & CAD"
        ]
    },
    {
        "name": "Diploma in Computer Engineering (Polytechnic)",
        "duration": "3 Years",
        "description": "Basic engineering diploma covering programming basics, hardware troubleshooting, web design, and network setups. Enables direct BE/B.Tech 2nd year entry.",
        "careers": [
            "Junior Web Developer",
            "Hardware Technician",
            "Network Support Assistant"
        ],
        "skills": [
            "JavaScript",
            "HTML/CSS",
            "Troubleshooting",
            "Circuit Design"
        ],
        "subjects": [
            "Programming in C",
            "Computer Hardware & Networking",
            "Data Structures Basics",
            "Operating Systems",
            "Web Design Foundations"
        ]
    },
    {
        "name": "Diploma in Mechanical Engineering (Polytechnic)",
        "duration": "3 Years",
        "description": "Basic engineering diploma covering machine drawing, CAD fundamentals, workshop machining, and thermal engines.",
        "careers": [
            "Junior CAD Drafter",
            "Production Assistant",
            "Maintenance Supervisor"
        ],
        "skills": [
            "CAD Modeling",
            "Troubleshooting",
            "Workshop Tools",
            "Materials Selection"
        ],
        "subjects": [
            "Engineering Graphics",
            "Manufacturing Technology",
            "Thermal Engineering",
            "Fluid Mechanics Basics",
            "CAD/CAM Laboratory"
        ]
    },
    {
        "name": "Diploma in Electrical & Electronics (Polytechnic)",
        "duration": "3 Years",
        "description": "Basic diploma in electrical wiring, AC/DC motors, circuit troubleshooting, and basic electronics.",
        "careers": [
            "Junior Electrical Technician",
            "Substation Assistant",
            "Control Board Operator"
        ],
        "skills": [
            "Circuit Design",
            "Troubleshooting",
            "Electrical Wiring",
            "Safety Protocols"
        ],
        "subjects": [
            "Electric Circuit Theory",
            "Electrical Machines",
            "Digital Electronics Basics",
            "Power Wiring & Safety",
            "Measurement & Instrumentation"
        ]
    },
    {
        "name": "Diploma in Civil Engineering (Polytechnic)",
        "duration": "3 Years",
        "description": "Basic diploma covering site surveying, building materials, AUTOCAD drafting, and concrete mixing.",
        "careers": [
            "Junior Site Surveyor",
            "CAD Draftsman",
            "Construction Supervisor"
        ],
        "skills": [
            "AUTOCAD",
            "Site Surveying",
            "Estimation & Costing",
            "Troubleshooting"
        ],
        "subjects": [
            "Surveying I & II",
            "Building Materials & Construction",
            "Structural Mechanics Basics",
            "AUTOCAD Practice",
            "Construction Management"
        ]
    },
    {
        "name": "Diploma in Automobile Engineering (Polytechnic)",
        "duration": "3 Years",
        "description": "Basic diploma in IC engines, vehicle chassis design, auto electronics, and servicing mechanics.",
        "careers": [
            "Auto Technician",
            "Service Supervisor",
            "Vehicle Inspector"
        ],
        "skills": [
            "Troubleshooting",
            "Workshop Tools",
            "CAD Modeling",
            "Maintenance"
        ],
        "subjects": [
            "Automotive Engines",
            "Chassis & Transmission",
            "Auto Electrical Systems",
            "Vehicle Servicing Lab",
            "CAD Drafting"
        ]
    },
    {
        "name": "Diploma in Architecture Assistantship",
        "duration": "3 Years",
        "description": "Basic diploma in 2D/3D architectural drafting, building codes, model making, and interior layouts.",
        "careers": [
            "Architectural Draftsman",
            "3D Visualizer",
            "Interior Assistant"
        ],
        "skills": [
            "AUTOCAD",
            "Figma Design",
            "CAD Modeling",
            "Creative Writing"
        ],
        "subjects": [
            "Architectural Drafting",
            "Building Construction Basics",
            "Interior Design Foundations",
            "3D SketchUp/CAD",
            "History of Buildings"
        ]
    },
    {
        "name": "Diploma in Interior Design & Decoration",
        "duration": "3 Years",
        "description": "Basic diploma in spatial planning, furniture design, color theory, lighting schemes, and residential decoration.",
        "careers": [
            "Interior Decorator",
            "Furniture Designer",
            "Lighting Assistant"
        ],
        "skills": [
            "Figma Design",
            "Creative Writing",
            "AUTOCAD",
            "Communication"
        ],
        "subjects": [
            "Interior Space Planning",
            "Furniture Construction",
            "Color & Lighting Dynamics",
            "AUTOCAD for Interiors",
            "Residential Styling"
        ]
    },
    {
        "name": "Diploma in Medical Lab Technology (DMLT)",
        "duration": "2 Years",
        "description": "Basic clinical diploma covering blood testing, pathology lab equipment, microbiology staining, and sample analysis.",
        "careers": [
            "Medical Lab Technician",
            "Pathology Assistant",
            "Phlebotomist"
        ],
        "skills": [
            "Clinical Diagnosis",
            "Microbiology",
            "Laboratory Testing",
            "Patient Care"
        ],
        "subjects": [
            "Clinical Biochemistry",
            "Hematology & Blood Banking",
            "Clinical Microbiology",
            "Histopathology Basics",
            "Lab Diagnostics Practice"
        ]
    },
    {
        "name": "Diploma in Pharmacy (D.Pharm)",
        "duration": "2 Years",
        "description": "Basic pharmacy diploma covering retail drug compounding, prescription reading, hospital drug inventory, and medical ethics.",
        "careers": [
            "Retail Pharmacist",
            "Medical Store Operator",
            "Hospital Pharmacy Assistant"
        ],
        "skills": [
            "Pharmacology",
            "Chemistry Labs",
            "Patient Care",
            "Troubleshooting"
        ],
        "subjects": [
            "Pharmaceutics I & II",
            "Pharmaceutical Chemistry",
            "Pharmacology Basics",
            "Hospital & Clinical Pharmacy",
            "Drug Store Management"
        ]
    },
    {
        "name": "ITI Certification in Computer Operator (COPA)",
        "duration": "1 Year",
        "description": "Basic vocational certificate in office automation, data entry, PC troubleshooting, HTML, and Tally accounting.",
        "careers": [
            "Computer Operator",
            "Data Entry Specialist",
            "Office Assistant"
        ],
        "skills": [
            "Excel",
            "HTML/CSS",
            "Troubleshooting",
            "Accounting"
        ],
        "subjects": [
            "Computer Fundamentals",
            "MS Office Operations",
            "HTML & Web Basics",
            "Tally ERP Basics",
            "Practical PC Servicing"
        ]
    },
    {
        "name": "ITI Certification in Electrician & Wireman",
        "duration": "2 Years",
        "description": "Basic vocational certificate in house wiring, industrial motor winding, transformer maintenance, and electrical safety.",
        "careers": [
            "Industrial Electrician",
            "Maintenance Electrician",
            "Wireman"
        ],
        "skills": [
            "Troubleshooting",
            "Electrical Wiring",
            "Workshop Tools",
            "Safety Protocols"
        ],
        "subjects": [
            "Electrician Trade Theory",
            "Wiring Diagrams & Practice",
            "Motor Winding & Servicing",
            "Workshop Calculation",
            "Safety & First Aid"
        ]
    },
    {
        "name": "ITI Certification in Mechanical Fitter & Machinist",
        "duration": "2 Years",
        "description": "Basic vocational certificate in lathe machine operations, metal filing, grinding, precision measurement, and fitting.",
        "careers": [
            "Industrial Fitter",
            "Machinist Operator",
            "Maintenance Worker"
        ],
        "skills": [
            "Troubleshooting",
            "Workshop Tools",
            "Maintenance",
            "Materials Selection"
        ],
        "subjects": [
            "Fitter Trade Theory",
            "Lathe & Milling Machine Practice",
            "Engineering Drawing Basics",
            "Precision Instruments",
            "Workshop Science"
        ]
    },
    {
        "name": "ITI Certification in Draftsman Civil & Surveyor",
        "duration": "2 Years",
        "description": "Basic vocational certificate in hand drafting, leveling instruments, chain surveying, and AUTOCAD plan creation.",
        "careers": [
            "Civil Draftsman",
            "Surveyor Assistant",
            "Map Tracer"
        ],
        "skills": [
            "AUTOCAD",
            "Site Surveying",
            "Troubleshooting",
            "Critical Thinking"
        ],
        "subjects": [
            "Civil Drafting Theory",
            "Surveying & Leveling Practice",
            "AUTOCAD 2D Drawing",
            "Building Plan Calculations",
            "Engineering Drawing"
        ]
    },
    {
        "name": "ITI Certification in Welder & Sheet Metal",
        "duration": "1 Year",
        "description": "Basic vocational certificate in ARC welding, TIG/MIG welding, metal cutting, and sheet metal fabrication.",
        "careers": [
            "Maintenance Welder",
            "Fabrication Technician",
            "Sheet Metal Worker"
        ],
        "skills": [
            "Troubleshooting",
            "Workshop Tools",
            "Maintenance",
            "Safety Protocols"
        ],
        "subjects": [
            "Welding Trade Theory",
            "ARC & Gas Welding Practice",
            "TIG/MIG Welding Operations",
            "Sheet Metal Fabrication",
            "Workshop Safety"
        ]
    }
],
  "after12th": [
    {
        "name": "B.E. / B.Tech Computer Science & Engineering (CSE)",
        "duration": "4 Years",
        "description": "Standard engineering degree covering data structures, operating systems, cloud architectures, database systems, and software design.",
        "careers": [
            "Software Engineer",
            "Systems Architect",
            "Full Stack Developer",
            "Database Administrator"
        ],
        "skills": [
            "JavaScript",
            "Python",
            "SQL",
            "React.js",
            "Java",
            "Data Structures"
        ],
        "subjects": [
            "Data Structures & Algorithms",
            "Operating Systems",
            "Database Management Systems (DBMS)",
            "Computer Networks",
            "Software Engineering",
            "Discrete Math"
        ]
    },
    {
        "name": "B.E. / B.Tech Artificial Intelligence & Data Science",
        "duration": "4 Years",
        "description": "Advanced tech degree covering machine learning, deep learning neural networks, big data pipelines, and computer vision.",
        "careers": [
            "AI Engineer",
            "Machine Learning Engineer",
            "Data Scientist",
            "NLP Specialist"
        ],
        "skills": [
            "Python",
            "TensorFlow/PyTorch",
            "SQL",
            "Machine Learning",
            "Data Analysis"
        ],
        "subjects": [
            "Introduction to AI",
            "Machine Learning Foundations",
            "Deep Learning Architectures",
            "Big Data Analytics",
            "Natural Language Processing",
            "Computer Vision"
        ]
    },
    {
        "name": "B.E. / B.Tech Information Technology (IT)",
        "duration": "4 Years",
        "description": "Standard degree focusing on web systems, enterprise software, network administration, cloud computing, and IT security.",
        "careers": [
            "IT Consultant",
            "Cloud Engineer",
            "Web Developer",
            "Network Administrator"
        ],
        "skills": [
            "JavaScript",
            "AWS Cloud",
            "SQL",
            "HTML/CSS",
            "Troubleshooting"
        ],
        "subjects": [
            "Web Technologies",
            "Cloud Computing",
            "Information Security",
            "Enterprise Java",
            "Database Systems",
            "Computer Networks"
        ]
    },
    {
        "name": "B.E. / B.Tech Cyber Security & Cloud Computing",
        "duration": "4 Years",
        "description": "Specialized degree in network defense, ethical hacking, digital forensics, cloud infrastructure, and zero-trust security.",
        "careers": [
            "Cyber Security Analyst",
            "Cloud Security Architect",
            "Ethical Hacker",
            "Security Consultant"
        ],
        "skills": [
            "Python",
            "AWS Cloud",
            "Troubleshooting",
            "SQL",
            "JavaScript"
        ],
        "subjects": [
            "Network Defense & Firewalls",
            "Ethical Hacking & Pen Testing",
            "Cloud Security Architectures",
            "Digital Forensics",
            "Applied Cryptography"
        ]
    },
    {
        "name": "B.E. / B.Tech Mechanical Engineering",
        "duration": "4 Years",
        "description": "Standard core engineering degree covering thermodynamics, fluid mechanics, machine design, CAD/CAM, and automotive systems.",
        "careers": [
            "Mechanical Design Engineer",
            "Production Engineer",
            "Automobile Engineer",
            "Robotics Specialist"
        ],
        "skills": [
            "CAD Modeling",
            "Thermodynamics",
            "Materials Selection",
            "MATLAB",
            "Troubleshooting"
        ],
        "subjects": [
            "Engineering Thermodynamics",
            "Fluid Mechanics",
            "Strength of Materials",
            "Kinematics of Machinery",
            "Machine Design",
            "Heat Transfer"
        ]
    },
    {
        "name": "B.E. / B.Tech Robotics & Mechatronics",
        "duration": "4 Years",
        "description": "Advanced multidisciplinary degree combining mechanical design, electronics, sensors, control systems, and robotic programming.",
        "careers": [
            "Robotics Engineer",
            "Automation Specialist",
            "Mechatronics Designer"
        ],
        "skills": [
            "CAD Modeling",
            "Circuit Design",
            "Python",
            "MATLAB",
            "Troubleshooting"
        ],
        "subjects": [
            "Robotic Kinematics & Dynamics",
            "Microcontrollers & Sensors",
            "Control Systems",
            "Industrial Automation & PLC",
            "Robotic Programming"
        ]
    },
    {
        "name": "B.E. / B.Tech Civil Engineering",
        "duration": "4 Years",
        "description": "Standard core degree covering structural mechanics, geotechnical engineering, surveying, concrete tech, and transportation infrastructure.",
        "careers": [
            "Civil Site Engineer",
            "Structural Analyst",
            "Urban Infrastructure Planner"
        ],
        "skills": [
            "AUTOCAD",
            "STAAD Pro",
            "Site Surveying",
            "Estimation & Costing",
            "Project Management"
        ],
        "subjects": [
            "Structural Analysis",
            "Geotechnical Engineering",
            "Concrete Technology",
            "Transportation Engineering",
            "Surveying & Leveling",
            "Water Resources"
        ]
    },
    {
        "name": "B.E. / B.Tech Electrical & Electronics (EEE)",
        "duration": "4 Years",
        "description": "Standard core degree covering power generation, electrical grid systems, renewable energy, control systems, and power electronics.",
        "careers": [
            "Electrical Engineer",
            "Power Grid Engineer",
            "Control Systems Engineer"
        ],
        "skills": [
            "Circuit Design",
            "Troubleshooting",
            "MATLAB",
            "Mathematics"
        ],
        "subjects": [
            "Circuit Theory",
            "Electrical Machines I & II",
            "Power Systems Analysis",
            "Control Systems",
            "Power Electronics",
            "Renewable Energy"
        ]
    },
    {
        "name": "B.E. / B.Tech Electronics & Communication (ECE)",
        "duration": "4 Years",
        "description": "Standard core degree covering VLSI chip design, wireless communication, microprocessors, signal processing, and embedded systems.",
        "careers": [
            "Embedded Systems Engineer",
            "VLSI Design Engineer",
            "Telecom Engineer"
        ],
        "skills": [
            "Circuit Design",
            "Troubleshooting",
            "Python",
            "MATLAB"
        ],
        "subjects": [
            "Digital Electronics",
            "Microprocessors & Microcontrollers",
            "VLSI Design",
            "Signals & Systems",
            "Wireless Communication",
            "Embedded Systems"
        ]
    },
    {
        "name": "B.E. / B.Tech Chemical Engineering",
        "duration": "4 Years",
        "description": "Standard degree focusing on chemical reaction engineering, petroleum refining, polymer synthesis, and industrial safety.",
        "careers": [
            "Chemical Process Engineer",
            "Refinery Engineer",
            "Quality Control Lead"
        ],
        "skills": [
            "Chemistry Labs",
            "Troubleshooting",
            "Process Control",
            "Critical Thinking"
        ],
        "subjects": [
            "Chemical Reaction Engineering",
            "Mass Transfer Operations",
            "Heat Transfer",
            "Process Dynamics & Control",
            "Chemical Thermodynamics"
        ]
    },
    {
        "name": "B.E. / B.Tech Aerospace & Avionics Engineering",
        "duration": "4 Years",
        "description": "Specialized degree in aircraft dynamics, spacecraft propulsion, orbital mechanics, flight control systems, and aerodynamics.",
        "careers": [
            "Aerospace Engineer",
            "Avionics Specialist",
            "Flight Systems Analyst"
        ],
        "skills": [
            "CAD Modeling",
            "Thermodynamics",
            "Troubleshooting",
            "MATLAB",
            "Research"
        ],
        "subjects": [
            "Aerodynamics I & II",
            "Aircraft Propulsion",
            "Flight Mechanics",
            "Control Systems",
            "Aerospace Structures",
            "Orbital Mechanics"
        ]
    },
    {
        "name": "B.E. / B.Tech Biotechnology Engineering",
        "duration": "4 Years",
        "description": "Standard engineering degree combining molecular biology, genetic engineering, bioprocess technology, and immunology.",
        "careers": [
            "Biotech Engineer",
            "Clinical Research Associate",
            "Bioprocess Analyst"
        ],
        "skills": [
            "PCR Lab Work",
            "Microbiology",
            "Gel Electrophoresis",
            "Academic Writing"
        ],
        "subjects": [
            "Molecular Biology",
            "Biochemistry",
            "Genetic Engineering",
            "Immunology",
            "Bioprocess Technology",
            "Cell Biology"
        ]
    },
    {
        "name": "B.S. Biomedical Engineering",
        "duration": "4 Years",
        "description": "Advanced degree combining engineering mechanics with medical sciences to design artificial organs, prosthetics, and MRI imaging systems.",
        "careers": [
            "Biomedical Engineer",
            "Medical Device Designer",
            "Clinical Engineer"
        ],
        "skills": [
            "CAD Modeling",
            "Circuit Design",
            "Clinical Diagnosis",
            "Troubleshooting"
        ],
        "subjects": [
            "Biomedical Instrumentation",
            "Biomechanics & Biomaterials",
            "Medical Imaging Systems",
            "Human Physiology for Engineers",
            "Bio-Signal Processing"
        ]
    },
    {
        "name": "B.S. Marine Engineering & Nautical Science",
        "duration": "4 Years",
        "description": "Specialized maritime degree covering ship engines, naval architecture, navigation regulations, and offshore engineering.",
        "careers": [
            "Marine Engineer",
            "Naval Architect",
            "Ship Deck Officer"
        ],
        "skills": [
            "Troubleshooting",
            "CAD Modeling",
            "Leadership",
            "Site Surveying"
        ],
        "subjects": [
            "Marine Diesel Engines",
            "Naval Architecture Principles",
            "Ship Auxiliary Machinery",
            "Maritime Safety & Law",
            "Marine Electrical Systems"
        ]
    },
    {
        "name": "B.S. Renewable Energy & Environmental Engineering",
        "duration": "4 Years",
        "description": "Advanced climate tech degree in solar photovoltaics, wind energy mechanics, green hydrogen, and environmental impact assessment.",
        "careers": [
            "Renewable Energy Engineer",
            "Environmental Consultant",
            "Sustainability Lead"
        ],
        "skills": [
            "CAD Modeling",
            "Troubleshooting",
            "Research",
            "Project Management"
        ],
        "subjects": [
            "Solar PV Technology",
            "Wind Power Engineering",
            "Bioenergy Systems",
            "Environmental Impact Assessment",
            "Smart Grid Integration"
        ]
    },
    {
        "name": "MBBS (Bachelor of Medicine, Bachelor of Surgery)",
        "duration": "5.5 Years",
        "description": "Standard primary professional medical degree covering human anatomy, pharmacology, pathology, pediatrics, and clinical surgery.",
        "careers": [
            "General Physician",
            "Clinical Researcher",
            "Hospital Administrator",
            "Medical Officer"
        ],
        "skills": [
            "Clinical Diagnosis",
            "Patient Care",
            "Pharmacology",
            "Emergency Medicine"
        ],
        "subjects": [
            "Human Anatomy",
            "Medical Biochemistry",
            "General Pathology & Bacteriology",
            "Pharmacology & Therapeutics",
            "Community Medicine",
            "General Surgery"
        ]
    },
    {
        "name": "BDS (Bachelor of Dental Surgery)",
        "duration": "5 Years",
        "description": "Standard dental medical degree covering oral pathology, dental surgery, orthodontics, periodontics, and prosthodontics.",
        "careers": [
            "Dental Surgeon",
            "Oral Pathologist",
            "Dental Consultant"
        ],
        "skills": [
            "Clinical Diagnosis",
            "Patient Care",
            "Laboratory Testing",
            "Emergency Medicine"
        ],
        "subjects": [
            "Dental Anatomy",
            "General Pathology",
            "Oral Medicine & Radiology",
            "Periodontology",
            "Prosthodontics",
            "Oral Surgery"
        ]
    },
    {
        "name": "Bachelor of Pharmacy (B.Pharm)",
        "duration": "4 Years",
        "description": "Standard professional pharmacy degree covering drug synthesis, pharmaceutics formulation, medicinal chemistry, and pharmacology.",
        "careers": [
            "Pharmacist",
            "Drug Inspector",
            "Clinical Research Associate",
            "Formulation Scientist"
        ],
        "skills": [
            "Pharmacology",
            "Chemistry Labs",
            "Clinical Diagnosis",
            "Troubleshooting"
        ],
        "subjects": [
            "Pharmaceutics I-IV",
            "Medicinal Chemistry",
            "Pharmacology & Therapeutics",
            "Pharmacognosy",
            "Pharmaceutical Analysis"
        ]
    },
    {
        "name": "B.Sc Nursing & Allied Healthcare",
        "duration": "4 Years",
        "description": "Standard healthcare degree covering patient care, medical-surgical nursing, pharmacology, ward management, and community health.",
        "careers": [
            "Registered Nurse",
            "Clinical Care Coordinator",
            "Nursing Supervisor"
        ],
        "skills": [
            "Patient Care",
            "Clinical Diagnosis",
            "Pharmacology",
            "Communication"
        ],
        "subjects": [
            "Anatomy & Physiology",
            "Foundations of Nursing",
            "Medical-Surgical Nursing",
            "Community Health Nursing",
            "Pharmacology"
        ]
    },
    {
        "name": "B.Sc Physiotherapy (BPT)",
        "duration": "4.5 Years",
        "description": "Standard rehabilitation degree covering human biomechanics, exercise therapy, electrotherapy, and musculoskeletal rehabilitation.",
        "careers": [
            "Physiotherapist",
            "Sports Rehab Specialist",
            "Clinical Therapist"
        ],
        "skills": [
            "Patient Care",
            "Clinical Diagnosis",
            "Troubleshooting",
            "Communication"
        ],
        "subjects": [
            "Human Anatomy & Physiology",
            "Biomechanics & Kinesiology",
            "Exercise Therapy",
            "Electrotherapy",
            "Orthopedic Rehabilitation"
        ]
    },
    {
        "name": "B.Sc Medical Laboratory Technology (BMLT)",
        "duration": "3 Years",
        "description": "Standard clinical laboratory degree covering hematology, pathology diagnostics, clinical biochemistry, and blood bank management.",
        "careers": [
            "Medical Lab Technologist",
            "Pathology Lab Manager",
            "Clinical Analyst"
        ],
        "skills": [
            "Laboratory Testing",
            "Clinical Diagnosis",
            "Microbiology",
            "Troubleshooting"
        ],
        "subjects": [
            "Advanced Clinical Biochemistry",
            "Hematology & Blood Transfusion",
            "Clinical Microbiology",
            "Histopathology",
            "Lab Management"
        ]
    },
    {
        "name": "B.Sc Radiography & Medical Imaging Technology",
        "duration": "3 Years",
        "description": "Specialized medical imaging degree covering X-ray technology, CT scan operations, MRI physics, and radiation safety.",
        "careers": [
            "Radiographer",
            "MRI/CT Technologist",
            "Imaging Specialist"
        ],
        "skills": [
            "Clinical Diagnosis",
            "Troubleshooting",
            "Patient Care",
            "Physics Lab Work"
        ],
        "subjects": [
            "Radiographic Physics",
            "Anatomy for Imaging",
            "CT & MRI Technology",
            "Radiation Protection & Safety",
            "Radiographic Procedures"
        ]
    },
    {
        "name": "B.S. Neuroscience & Cognitive Science",
        "duration": "4 Years",
        "description": "Advanced science degree covering brain anatomy, neural pathways, synaptic plasticity, neuroimaging, and cognitive psychology.",
        "careers": [
            "Neuroscience Researcher",
            "Clinical Lab Technologist",
            "Cognitive Analyst"
        ],
        "skills": [
            "Research",
            "Clinical Diagnosis",
            "Microbiology",
            "Critical Thinking"
        ],
        "subjects": [
            "Fundamentals of Neuroscience",
            "Neuroanatomy",
            "Cellular Neuroscience",
            "Cognitive Psychology",
            "Neuroimaging Principles"
        ]
    },
    {
        "name": "B.Sc Agriculture & Horticulture Science",
        "duration": "4 Years",
        "description": "Standard agricultural degree covering agronomy principles, crop genetics, soil science, plant pathology, and farm technology.",
        "careers": [
            "Agriculture Officer",
            "Soil Surveyor",
            "Agronomist",
            "Farm Manager"
        ],
        "skills": [
            "Soil Testing",
            "Microbiology",
            "Troubleshooting",
            "Critical Thinking"
        ],
        "subjects": [
            "Agronomy Principles",
            "Soil Science & Chemistry",
            "Plant Pathology",
            "Crop Breeding",
            "Agricultural Entomology",
            "Farm Economics"
        ]
    },
    {
        "name": "B.Sc Forestry & Environmental Science",
        "duration": "4 Years",
        "description": "Standard environmental degree covering forest ecology, wildlife conservation, silviculture, and environmental law.",
        "careers": [
            "Forest Officer",
            "Wildlife Conservationist",
            "Environmental Analyst"
        ],
        "skills": [
            "Research",
            "Microbiology",
            "Critical Thinking",
            "Academic Writing"
        ],
        "subjects": [
            "Silviculture Principles",
            "Forest Ecology",
            "Wildlife Management",
            "Forest Surveying",
            "Environmental Law & Policy"
        ]
    },
    {
        "name": "B.Sc Physics & Astrophysics",
        "duration": "3 Years",
        "description": "Standard basic science degree covering classical mechanics, quantum theory, electromagnetism, wave optics, and astrophysics.",
        "careers": [
            "Lab Analyst",
            "Scientific Researcher",
            "Technical Writer",
            "Astrophysicist Associate"
        ],
        "skills": [
            "Physics Lab Work",
            "Troubleshooting",
            "Mathematics",
            "Critical Thinking"
        ],
        "subjects": [
            "Classical Mechanics",
            "Electromagnetism",
            "Quantum Mechanics",
            "Wave Optics",
            "Astrophysics Basics",
            "Thermodynamics"
        ]
    },
    {
        "name": "B.Sc Chemistry & Industrial Synthesis",
        "duration": "3 Years",
        "description": "Standard basic science degree covering organic synthesis, inorganic compounds, physical chemistry, analytical instruments, and polymer tech.",
        "careers": [
            "Chemist",
            "Quality Control Officer",
            "Chemical Lab Analyst"
        ],
        "skills": [
            "Chemistry Labs",
            "Microbiology",
            "Troubleshooting",
            "Critical Thinking"
        ],
        "subjects": [
            "Organic Chemistry",
            "Inorganic Synthesis",
            "Physical Chemistry",
            "Analytical Chemistry",
            "Polymer Science"
        ]
    },
    {
        "name": "B.Sc Mathematics & Actuarial Statistics",
        "duration": "3 Years",
        "description": "Standard basic science degree covering linear algebra, real analysis, probability theory, stochastic modeling, and actuarial statistics.",
        "careers": [
            "Data Analyst",
            "Actuarial Associate",
            "Risk Modeler",
            "Statistician"
        ],
        "skills": [
            "Mathematics",
            "Data Analysis",
            "Python",
            "SQL",
            "Critical Thinking"
        ],
        "subjects": [
            "Linear Algebra",
            "Real Analysis",
            "Probability Theory",
            "Regression Analysis",
            "Actuarial Mathematics",
            "Differential Equations"
        ]
    },
    {
        "name": "B.Sc Psychology & Behavioral Sciences",
        "duration": "3 Years",
        "description": "Standard basic science degree covering cognitive psychology, developmental psychology, clinical assessment, and behavioral neuroscience.",
        "careers": [
            "Behavioral Counselor",
            "HR Associate",
            "Research Assistant"
        ],
        "skills": [
            "Communication",
            "Critical Thinking",
            "Research",
            "Academic Writing"
        ],
        "subjects": [
            "General Psychology",
            "Cognitive Psychology",
            "Abnormal Psychology",
            "Social Psychology",
            "Developmental Psychology",
            "Psych Statistics"
        ]
    },
    {
        "name": "B.Sc Animation, VFX & Gaming Technology",
        "duration": "3 Years",
        "description": "Specialized visual degree covering 3D character modeling, visual effects compositing, game engine mechanics, and motion graphics.",
        "careers": [
            "3D Animator",
            "VFX Artist",
            "Game Level Designer",
            "Concept Artist"
        ],
        "skills": [
            "Figma Design",
            "Creative Writing",
            "Teamwork",
            "Troubleshooting"
        ],
        "subjects": [
            "Principles of Animation",
            "3D Modeling & Texturing",
            "Lighting & Rendering",
            "VFX Compositing",
            "Game Art & Design"
        ]
    },
    {
        "name": "B.Sc Aviation & Commercial Pilot Training",
        "duration": "3 Years",
        "description": "Specialized degree covering flight mechanics, air navigation, aviation meteorology, cockpit procedures, and flight simulator hours.",
        "careers": [
            "Commercial Pilot",
            "Flight Operations Officer",
            "Aviation Safety Consultant"
        ],
        "skills": [
            "Troubleshooting",
            "Critical Thinking",
            "Leadership",
            "Communication"
        ],
        "subjects": [
            "Air Navigation",
            "Aviation Meteorology",
            "Aircraft General Knowledge",
            "Air Law & Regulations",
            "Flight Radio Telephony"
        ]
    },
    {
        "name": "B.Sc Hotel Management & Catering Technology",
        "duration": "3 Years",
        "description": "Standard hospitality degree covering front office management, culinary arts, food & beverage operations, and hotel marketing.",
        "careers": [
            "Hotel Manager",
            "Hospitality Administrator",
            "F&B Executive"
        ],
        "skills": [
            "Communication",
            "Leadership",
            "Public Speaking",
            "Teamwork"
        ],
        "subjects": [
            "Culinary Production",
            "Food & Beverage Service",
            "Front Office Management",
            "Housekeeping Operations",
            "Hospitality Accounting"
        ]
    },
    {
        "name": "Bachelor of Architecture (B.Arch)",
        "duration": "5 Years",
        "description": "Standard professional architectural degree covering studio design, structural mechanics, building materials, urban planning, and 3D CAD drafting.",
        "careers": [
            "Architect",
            "Urban Planner",
            "Interior Architect",
            "Landscape Designer"
        ],
        "skills": [
            "AUTOCAD",
            "Figma Design",
            "CAD Modeling",
            "Creative Writing",
            "Project Management"
        ],
        "subjects": [
            "Architectural Design Studio I-X",
            "Building Construction & Materials",
            "History of Architecture",
            "Structures in Architecture",
            "Urban Planning"
        ]
    },
    {
        "name": "Bachelor of Design (B.Des - Industrial & UI/UX)",
        "duration": "4 Years",
        "description": "Standard professional design degree covering human-centered design, UI/UX interaction, industrial product design, and digital prototyping.",
        "careers": [
            "UI/UX Designer",
            "Product Designer",
            "Industrial Designer",
            "User Researcher"
        ],
        "skills": [
            "Figma Design",
            "Creative Writing",
            "Teamwork",
            "Communication"
        ],
        "subjects": [
            "Design Thinking Principles",
            "User Experience (UX) Research",
            "User Interface (UI) Design",
            "Industrial Prototyping",
            "Design Systems"
        ]
    },
    {
        "name": "Bachelor of Fine Arts (BFA - Visual Arts)",
        "duration": "4 Years",
        "description": "Standard fine arts degree covering visual painting, sculpture, digital illustration, art history, and printmaking aesthetics.",
        "careers": [
            "Fine Artist",
            "Digital Illustrator",
            "Concept Artist",
            "Art Director"
        ],
        "skills": [
            "Figma Design",
            "Creative Writing",
            "Teamwork",
            "Communication"
        ],
        "subjects": [
            "Drawing & Composition",
            "History of Art",
            "Sculpture Techniques",
            "Digital Illustration",
            "Aesthetics & Graphic Design"
        ]
    },
    {
        "name": "B.A. Fashion Design & Apparel Technology",
        "duration": "4 Years",
        "description": "Standard fashion degree covering garment construction, textile science, fashion illustration, digital pattern making, and merchandising.",
        "careers": [
            "Fashion Designer",
            "Textile Specialist",
            "Apparel Stylist",
            "Fashion Merchandiser"
        ],
        "skills": [
            "Figma Design",
            "Creative Writing",
            "Teamwork",
            "Communication"
        ],
        "subjects": [
            "Fashion Illustration",
            "Textile Science",
            "Pattern Making",
            "Garment Construction",
            "Apparel Merchandising"
        ]
    },
    {
        "name": "B.A. Journalism & Digital Mass Communication",
        "duration": "3 Years",
        "description": "Standard media degree covering news reporting, video editing, media laws, digital SEO journalism, and public relations.",
        "careers": [
            "Digital Journalist",
            "News Editor",
            "Public Relations Specialist",
            "Media Producer"
        ],
        "skills": [
            "Content Writing",
            "Copywriting",
            "Interviewing",
            "Public Speaking",
            "Communication"
        ],
        "subjects": [
            "Introduction to Journalism",
            "Reporting & Editing",
            "Media Laws & Ethics",
            "Broadcast Journalism",
            "Digital Media & SEO"
        ]
    },
    {
        "name": "B.A. Economics (Honours)",
        "duration": "3 Years",
        "description": "Standard basic social science degree covering microeconomics, macroeconomics, econometrics, public policy, and monetary economics.",
        "careers": [
            "Economic Analyst",
            "Financial Consultant",
            "Policy Researcher",
            "Data Analyst"
        ],
        "skills": [
            "Financial Analysis",
            "Mathematics",
            "Research",
            "Academic Writing",
            "Excel"
        ],
        "subjects": [
            "Microeconomic Theory",
            "Macroeconomic Theory",
            "Mathematical Economics",
            "Introductory Econometrics",
            "Public Finance"
        ]
    },
    {
        "name": "B.A. English Literature & Linguistics",
        "duration": "3 Years",
        "description": "Standard humanities degree covering British & American poetry, world drama, literary theory, linguistics, and creative writing.",
        "careers": [
            "Content Writer",
            "Copywriter",
            "Digital Editor",
            "PR Assistant"
        ],
        "skills": [
            "Creative Writing",
            "Content Writing",
            "Copywriting",
            "Academic Writing",
            "Communication"
        ],
        "subjects": [
            "History of English Literature",
            "Shakespearean Drama",
            "Modern Poetry",
            "Literary Criticism",
            "Creative Writing Workshop"
        ]
    },
    {
        "name": "B.A. Political Science & International Relations",
        "duration": "3 Years",
        "description": "Standard humanities degree covering comparative political systems, Indian constitution, international diplomacy, and public policy.",
        "careers": [
            "Policy Analyst",
            "Diplomatic Associate",
            "Political Researcher",
            "Journalist"
        ],
        "skills": [
            "Critical Thinking",
            "Research",
            "Academic Writing",
            "Public Speaking",
            "Communication"
        ],
        "subjects": [
            "Political Theory",
            "Indian Politics",
            "Comparative Politics",
            "International Relations",
            "Public Administration"
        ]
    },
    {
        "name": "B.Com (General Accounting & Taxation)",
        "duration": "3 Years",
        "description": "Standard business degree covering financial accounting, corporate laws, cost accounting, GST taxation, and auditing.",
        "careers": [
            "Accountant",
            "Tax Consultant",
            "Auditor",
            "Finance Assistant"
        ],
        "skills": [
            "Accounting",
            "Tally ERP",
            "Taxation",
            "Financial Analysis",
            "Excel"
        ],
        "subjects": [
            "Financial Accounting",
            "Corporate Law",
            "Cost Accounting",
            "GST & Income Tax",
            "Auditing Principles"
        ]
    },
    {
        "name": "B.Com (Honours - Finance & Banking)",
        "duration": "3 Years",
        "description": "Specialized commerce degree focusing on corporate finance, banking operations, investment management, and financial markets.",
        "careers": [
            "Financial Analyst",
            "Investment Banker",
            "Bank Probationary Officer",
            "Credit Risk Analyst"
        ],
        "skills": [
            "Financial Analysis",
            "Excel",
            "Accounting",
            "Auditing"
        ],
        "subjects": [
            "Corporate Finance",
            "Banking Operations",
            "Financial Markets & Services",
            "Investment Analysis",
            "Risk Management"
        ]
    },
    {
        "name": "BBA (Bachelor of Business Administration)",
        "duration": "3 Years",
        "description": "Standard management degree covering marketing, human resources, organizational behavior, business finance, and operations.",
        "careers": [
            "Marketing Executive",
            "HR Assistant",
            "Business Operations Analyst"
        ],
        "skills": [
            "Leadership",
            "Project Management",
            "Public Speaking",
            "Communication"
        ],
        "subjects": [
            "Principles of Management",
            "Marketing Management",
            "Human Resource Management",
            "Organizational Behavior",
            "Financial Management"
        ]
    },
    {
        "name": "B.S. Actuarial Science & Risk Management",
        "duration": "3 Years",
        "description": "Specialized finance & math degree covering risk assessment, insurance analytics, probability theory, and financial modeling.",
        "careers": [
            "Actuary",
            "Risk Analyst",
            "Insurance Modeler",
            "Quantitative Analyst"
        ],
        "skills": [
            "Mathematics",
            "Financial Analysis",
            "Python",
            "SQL",
            "Excel"
        ],
        "subjects": [
            "Actuarial Mathematics",
            "Financial Economics",
            "Risk Theory",
            "Life Contingencies",
            "Applied Statistics"
        ]
    },
    {
        "name": "Integrated BA LLB / BBA LLB (Corporate Law)",
        "duration": "5 Years",
        "description": "Standard dual professional law degree covering constitutional law, corporate contracts, criminal law, cyber law, and court mooting.",
        "careers": [
            "Corporate Lawyer",
            "Legal Consultant",
            "Legal Draftsman",
            "Advocate"
        ],
        "skills": [
            "Corporate Law",
            "Critical Thinking",
            "Academic Writing",
            "Communication"
        ],
        "subjects": [
            "Constitutional Law",
            "Law of Contracts",
            "Indian Penal Code",
            "Corporate Law",
            "Moot Court Practice",
            "Cyber Law"
        ]
    }
],
  "afterUG": [
    {
        "name": "M.Tech Computer Science & Artificial Intelligence",
        "duration": "2 Years",
        "description": "Advanced master degree in machine learning neural networks, cloud computing architectures, data science, and system algorithms.",
        "careers": [
            "Machine Learning Engineer",
            "System Architect",
            "AI Research Scientist"
        ],
        "skills": [
            "Machine Learning",
            "TensorFlow/PyTorch",
            "AWS Cloud",
            "Research",
            "Academic Writing"
        ],
        "subjects": [
            "Advanced Machine Learning",
            "Deep Neural Networks",
            "Cloud Architectures",
            "Cryptography & Security",
            "Advanced Algorithms"
        ]
    },
    {
        "name": "M.Tech Data Science & Big Analytics",
        "duration": "2 Years",
        "description": "Advanced degree focusing on big data processing frameworks (Hadoop/Spark), statistical analytics, and predictive modeling.",
        "careers": [
            "Data Science Lead",
            "Big Data Engineer",
            "Analytics Consultant"
        ],
        "skills": [
            "Python",
            "SQL",
            "Machine Learning",
            "Data Analysis",
            "Research"
        ],
        "subjects": [
            "Big Data Architectures",
            "Distributed Systems",
            "Statistical Machine Learning",
            "Predictive Analytics",
            "Data Visualization"
        ]
    },
    {
        "name": "M.S. Artificial Intelligence & Deep Learning",
        "duration": "2 Years",
        "description": "Global master degree in generative AI, multimodal neural networks, natural language processing, and autonomous vision systems.",
        "careers": [
            "AI Research Scientist",
            "ML Architect",
            "NLP Specialist"
        ],
        "skills": [
            "Python",
            "TensorFlow/PyTorch",
            "Machine Learning",
            "Research"
        ],
        "subjects": [
            "Deep Generative Models",
            "Natural Language Processing",
            "Computer Vision",
            "Reinforcement Learning",
            "AI Safety"
        ]
    },
    {
        "name": "M.S. Cyber Security & Threat Governance",
        "duration": "2 Years",
        "description": "Advanced degree in threat intelligence, cloud security governance, malware reverse engineering, and zero-trust systems.",
        "careers": [
            "Information Security Director",
            "Chief Security Officer (CISO)",
            "Security Architect"
        ],
        "skills": [
            "AWS Cloud",
            "Troubleshooting",
            "Python",
            "Research"
        ],
        "subjects": [
            "Advanced Threat Intelligence",
            "Cloud Security",
            "Malware Reverse Engineering",
            "Cyber Governance",
            "Applied Cryptography"
        ]
    },
    {
        "name": "MCA (Master of Computer Applications)",
        "duration": "2 Years",
        "description": "Standard master degree in full-stack web applications, relational databases, software design architectures, and mobile systems.",
        "careers": [
            "Software Engineer",
            "Systems Analyst",
            "Database Administrator"
        ],
        "skills": [
            "JavaScript",
            "React.js",
            "SQL",
            "Java",
            "Problem Solving"
        ],
        "subjects": [
            "Software Engineering",
            "Advanced Relational Databases",
            "Web Application Development",
            "Network Security",
            "Mobile Architectures"
        ]
    },
    {
        "name": "M.Tech Mechanical Engineering & Smart Manufacturing",
        "duration": "2 Years",
        "description": "Advanced degree in CAD/CAM automation, finite element analysis (FEA), computational fluid dynamics, and smart manufacturing.",
        "careers": [
            "Mechanical Design Engineer",
            "FEA Analyst",
            "Manufacturing Automation Lead"
        ],
        "skills": [
            "CAD Modeling",
            "Thermodynamics",
            "Materials Selection",
            "MATLAB",
            "Troubleshooting"
        ],
        "subjects": [
            "Finite Element Analysis",
            "Advanced Fluid Dynamics",
            "Smart Manufacturing Systems",
            "Computer-Aided Design",
            "Robotics Controls"
        ]
    },
    {
        "name": "M.Tech Robotics & Autonomous Systems",
        "duration": "2 Years",
        "description": "Specialized master degree in robotic kinematics, autonomous navigation, sensor fusion, and industrial mechatronics.",
        "careers": [
            "Robotics Specialist",
            "Autonomous Vehicle Engineer",
            "Automation Lead"
        ],
        "skills": [
            "CAD Modeling",
            "Circuit Design",
            "Python",
            "MATLAB",
            "Troubleshooting"
        ],
        "subjects": [
            "Robotic Kinematics & Dynamics",
            "Sensor Fusion Algorithms",
            "Autonomous Navigation",
            "Mechatronics Control",
            "Industrial Robotics"
        ]
    },
    {
        "name": "M.Tech VLSI & Embedded Systems Design",
        "duration": "2 Years",
        "description": "Specialized degree in microchip design, VLSI physical layout, System-on-Chip (SoC) design, and embedded system programming.",
        "careers": [
            "VLSI Design Engineer",
            "Chip Architect",
            "Embedded Firmware Engineer"
        ],
        "skills": [
            "Circuit Design",
            "Troubleshooting",
            "Python",
            "MATLAB"
        ],
        "subjects": [
            "Advanced VLSI Design",
            "System-on-Chip Architectures",
            "Digital Signal Hardware",
            "Analog Microelectronics",
            "Physical Verification"
        ]
    },
    {
        "name": "M.Tech Civil & Structural Engineering",
        "duration": "2 Years",
        "description": "Advanced structural engineering degree in earthquake dynamics, tall building design, smart concrete materials, and BIM modeling.",
        "careers": [
            "Structural Engineer",
            "Civil Project Manager",
            "Infrastructure Consultant"
        ],
        "skills": [
            "CAD Modeling",
            "Structural Analysis",
            "Project Management",
            "Troubleshooting"
        ],
        "subjects": [
            "Advanced Structural Analysis",
            "Earthquake Resistant Design",
            "Finite Element Methods in Civil",
            "Infrastructure Management",
            "Tall Buildings"
        ]
    },
    {
        "name": "M.S. Biomedical Engineering & Medical Devices",
        "duration": "2 Years",
        "description": "Advanced degree in bio-imaging, neural implants, tissue engineering, prosthetics, and medical device regulatory approval.",
        "careers": [
            "Biomedical R&D Lead",
            "Medical Device Designer",
            "Clinical Systems Lead"
        ],
        "skills": [
            "CAD Modeling",
            "Clinical Diagnosis",
            "Circuit Design",
            "Research"
        ],
        "subjects": [
            "Advanced Bio-MEMS & Implants",
            "Medical Imaging Physics",
            "Tissue Engineering",
            "Bio-Signal Analytics",
            "Medical Device Regulations"
        ]
    },
    {
        "name": "M.S. Renewable Energy & Climate Engineering",
        "duration": "2 Years",
        "description": "Advanced climate tech degree in solar PV dynamics, wind power mechanics, green hydrogen, and smart grid integration.",
        "careers": [
            "Clean Energy Director",
            "Sustainability Lead",
            "Grid Energy Consultant"
        ],
        "skills": [
            "CAD Modeling",
            "Troubleshooting",
            "Research",
            "Project Management"
        ],
        "subjects": [
            "Solar & Wind Dynamics",
            "Hydrogen & Fuel Cells",
            "Energy Storage Tech",
            "Grid Integration",
            "Climate Technology Policy"
        ]
    },
    {
        "name": "MD / MS (Doctor of Medicine / Master of Surgery)",
        "duration": "3 Years",
        "description": "Standard medical postgraduate degree covering clinical pathology, internal medicine, surgical disciplines, and ward diagnostics.",
        "careers": [
            "Specialist Physician",
            "General Surgeon",
            "Clinical Researcher",
            "Hospital Administrator"
        ],
        "skills": [
            "Clinical Diagnosis",
            "Patient Care",
            "Pharmacology",
            "Emergency Medicine"
        ],
        "subjects": [
            "Clinical Pathology",
            "Advanced Pharmacotherapeutics",
            "Surgical Techniques",
            "Ward Diagnostics",
            "Medical Research"
        ]
    },
    {
        "name": "Master of Pharmacy (M.Pharm - Pharmaceutics)",
        "duration": "2 Years",
        "description": "Specialized pharmacy master degree in novel drug delivery systems, nanomedicine, pharmacokinetics, and regulatory affairs.",
        "careers": [
            "Pharmaceutical R&D Lead",
            "Senior Formulation Scientist",
            "Drug Regulator"
        ],
        "skills": [
            "Pharmacology",
            "Chemistry Labs",
            "Troubleshooting",
            "Academic Writing"
        ],
        "subjects": [
            "Advanced Pharmaceutics",
            "Novel Drug Delivery Systems",
            "Biopharmaceutics & Pharmacokinetics",
            "Regulatory Affairs",
            "Formulation Lab"
        ]
    },
    {
        "name": "M.Sc Clinical Psychology",
        "duration": "2 Years",
        "description": "Standard clinical psychology degree in psychopathology, psychotherapy techniques, psychological testing, and counseling.",
        "careers": [
            "Clinical Psychologist",
            "Mental Health Counselor",
            "Hospital Therapist"
        ],
        "skills": [
            "Clinical Diagnosis",
            "Patient Care",
            "Research",
            "Communication"
        ],
        "subjects": [
            "Advanced Psychopathology",
            "Psychotherapeutic Interventions",
            "Neuropsychological Assessment",
            "Child Mental Health",
            "Clinical Research Methods"
        ]
    },
    {
        "name": "M.Sc Medical Biotechnology & Molecular Research",
        "duration": "2 Years",
        "description": "Standard biotechnology master degree in recombinant DNA technology, gene splicing, vaccine development, and genomics.",
        "careers": [
            "Biotech Lab Analyst",
            "Clinical Research Associate",
            "Genomics Specialist"
        ],
        "skills": [
            "PCR Lab Work",
            "Microbiology",
            "Gel Electrophoresis",
            "Academic Writing"
        ],
        "subjects": [
            "Recombinant DNA Technology",
            "Advanced Cell Genetics",
            "Immunodiagnostics & Vaccines",
            "Bioprocess Development",
            "Bioinformatics"
        ]
    },
    {
        "name": "M.Sc Physics / Nanotechnology",
        "duration": "2 Years",
        "description": "Standard basic science master degree in quantum mechanics, solid-state physics, materials nanotechnology, and spectroscopy.",
        "careers": [
            "R&D Scientist",
            "Lab Director",
            "Scientific Consultant"
        ],
        "skills": [
            "Physics Lab Work",
            "Nanomaterials",
            "Python Lab Simulation",
            "Research"
        ],
        "subjects": [
            "Quantum Mechanics I & II",
            "Condensed Matter Physics",
            "Nanomaterials Characterization",
            "Electrodynamics",
            "Statistical Mechanics"
        ]
    },
    {
        "name": "M.Sc Chemistry & Pharmaceutical Analytics",
        "duration": "2 Years",
        "description": "Standard basic science master degree in advanced organic synthesis, pharmaceutical analysis, NMR spectroscopy, and polymer chemistry.",
        "careers": [
            "Senior Chemist",
            "Pharmaceutical Analyst",
            "Quality Control Lead"
        ],
        "skills": [
            "Chemistry Labs",
            "Troubleshooting",
            "Research",
            "Critical Thinking"
        ],
        "subjects": [
            "Advanced Organic Synthesis",
            "Spectroscopic Identification",
            "Physical Organic Chemistry",
            "Analytical Instrumentation",
            "Pharmaceutical Chemistry"
        ]
    },
    {
        "name": "M.Sc Mathematics & Computational Analytics",
        "duration": "2 Years",
        "description": "Standard basic science master degree in functional analysis, stochastic calculus, numerical methods, and quantitative analytics.",
        "careers": [
            "Quantitative Analyst",
            "Risk Modeler",
            "Data Science Specialist"
        ],
        "skills": [
            "Mathematics",
            "Data Analysis",
            "Python",
            "SQL",
            "Critical Thinking"
        ],
        "subjects": [
            "Functional Analysis",
            "Stochastic Calculus",
            "Numerical Methods",
            "Multivariate Data Analytics",
            "Mathematical Modeling"
        ]
    },
    {
        "name": "M.Sc Economics & Financial Analytics",
        "duration": "2 Years",
        "description": "Standard economics master degree in advanced econometrics, financial market modeling, quantitative policy analysis, and macro forecasting.",
        "careers": [
            "Financial Economist",
            "Risk Analyst",
            "Economic Researcher"
        ],
        "skills": [
            "Financial Analysis",
            "Python",
            "SQL",
            "Mathematics",
            "Critical Thinking"
        ],
        "subjects": [
            "Advanced Econometrics",
            "Micro & Macro Economic Theory",
            "Financial Time Series",
            "Applied Quantitative Analytics",
            "Public Policy Economics"
        ]
    },
    {
        "name": "MBA (Master of Business Administration - General)",
        "duration": "2 Years",
        "description": "Standard global business degree covering strategic management, marketing, operations, human resources, and business finance.",
        "careers": [
            "Management Consultant",
            "HR Manager",
            "Product Manager",
            "Operations Director"
        ],
        "skills": [
            "Leadership",
            "Financial Analysis",
            "Project Management",
            "Public Speaking",
            "Teamwork"
        ],
        "subjects": [
            "Strategic Corporate Management",
            "Marketing Strategy",
            "Financial Accounting & Analysis",
            "Human Resource Dynamics",
            "Global Operations"
        ]
    },
    {
        "name": "MBA Finance & Investment Banking",
        "duration": "2 Years",
        "description": "Specialized MBA degree in corporate valuations, M&A investment banking, portfolio management, and financial derivatives.",
        "careers": [
            "Investment Banker",
            "Financial Analyst",
            "Portfolio Manager",
            "Corporate Finance Lead"
        ],
        "skills": [
            "Financial Analysis",
            "Excel",
            "Leadership",
            "Project Management"
        ],
        "subjects": [
            "Corporate Financial Valuation",
            "Investment Banking & M&A",
            "Financial Derivatives",
            "Portfolio Management",
            "Risk Analytics"
        ]
    },
    {
        "name": "MBA Marketing & Digital Brand Strategy",
        "duration": "2 Years",
        "description": "Specialized MBA degree in digital brand building, consumer behavior analytics, digital ad campaigns, and market research.",
        "careers": [
            "Marketing Director",
            "Brand Strategist",
            "Digital Marketing Manager"
        ],
        "skills": [
            "Leadership",
            "Public Speaking",
            "Project Management",
            "Communication"
        ],
        "subjects": [
            "Brand Management",
            "Consumer Behavior Analytics",
            "Digital Marketing & SEO",
            "Market Research Methods",
            "Integrated Marketing Communications"
        ]
    },
    {
        "name": "MBA Business Analytics & Data Intelligence",
        "duration": "2 Years",
        "description": "Specialized MBA degree combining executive management leadership with data mining, predictive modeling, and business intelligence.",
        "careers": [
            "Business Analytics Manager",
            "Data Product Lead",
            "BI Consultant"
        ],
        "skills": [
            "Python",
            "SQL",
            "Financial Analysis",
            "Leadership",
            "Data Analysis"
        ],
        "subjects": [
            "Business Data Mining",
            "Predictive Analytics for Managers",
            "Data Visualization & BI Tools",
            "Prescriptive Analytics",
            "Data-Driven Strategy"
        ]
    },
    {
        "name": "M.Com Advanced Accounting & Corporate Auditing",
        "duration": "2 Years",
        "description": "Standard commerce master degree in corporate financial reporting, advanced auditing standards, tax management, and international trade.",
        "careers": [
            "Corporate Auditor",
            "Tax Manager",
            "Chief Accountant",
            "Finance Director"
        ],
        "skills": [
            "Auditing",
            "GST Filings",
            "Corporate Law",
            "Financial Analysis",
            "Excel"
        ],
        "subjects": [
            "Advanced Financial Reporting",
            "Corporate Audit Standards",
            "International Taxation",
            "Corporate Restructuring Law",
            "Direct Tax Administration"
        ]
    },
    {
        "name": "LL.M. (Master of Laws - Corporate & Cyber Law)",
        "duration": "1-2 Years",
        "description": "Standard master law degree in international commercial law, cybersecurity regulations, corporate governance, and IP law.",
        "careers": [
            "Corporate Lawyer",
            "Legal Consultant",
            "Compliance Director",
            "Legal Researcher"
        ],
        "skills": [
            "Corporate Law",
            "Critical Thinking",
            "Academic Writing",
            "Communication"
        ],
        "subjects": [
            "International Commercial Law",
            "Cybersecurity & Data Privacy Law",
            "Intellectual Property Rights",
            "Corporate Governance & Compliance",
            "Legal Research Methodology"
        ]
    },
    {
        "name": "M.A. Journalism & Digital Media",
        "duration": "2 Years",
        "description": "Standard media master degree in digital investigative journalism, broadcast news editing, media economics, and global press ethics.",
        "careers": [
            "Digital Journalist",
            "Senior Content Editor",
            "Media Director",
            "Public Relations Manager"
        ],
        "skills": [
            "Content Writing",
            "Copywriting",
            "Interviewing",
            "Public Speaking",
            "Communication"
        ],
        "subjects": [
            "Investigative Reporting",
            "Media Economics & Policy",
            "Broadcast News Systems",
            "Digital PR & Crisis Management",
            "Media Ethics & Law"
        ]
    },
    {
        "name": "M.A. Corporate PR & Digital Communications",
        "duration": "2 Years",
        "description": "Standard communications master degree in brand messaging, corporate public relations, crisis communications, and social media analytics.",
        "careers": [
            "PR Director",
            "Communications Lead",
            "Brand Strategist"
        ],
        "skills": [
            "Communication",
            "Copywriting",
            "Public Speaking",
            "Project Management"
        ],
        "subjects": [
            "Corporate Communications Strategy",
            "Digital Brand Building",
            "Public Relations & Advocacy",
            "Social Media Analytics",
            "Reputation Management"
        ]
    },
    {
        "name": "M.A. Fine Arts & Visual Design",
        "duration": "2 Years",
        "description": "Standard fine arts master degree in visual art practice, digital design systems, contemporary aesthetics, and museum curation.",
        "careers": [
            "Creative Director",
            "Art Director",
            "Principal UI/UX Architect",
            "Concept Artist"
        ],
        "skills": [
            "Figma Design",
            "Creative Writing",
            "Teamwork",
            "Communication"
        ],
        "subjects": [
            "Contemporary Art Practice",
            "Digital Design Systems",
            "UI/UX Design Leadership",
            "Art Criticism & Curation",
            "Visual Brand Identity"
        ]
    },
    {
        "name": "M.A. International Relations & Geopolitics",
        "duration": "2 Years",
        "description": "Standard humanities master degree in international security, foreign policy analysis, global governance, and diplomatic negotiation.",
        "careers": [
            "Diplomatic Officer",
            "Foreign Policy Analyst",
            "Senior Political Consultant"
        ],
        "skills": [
            "Critical Thinking",
            "Research",
            "Public Speaking",
            "Academic Writing",
            "Communication"
        ],
        "subjects": [
            "International Relations Theory",
            "Geopolitics & Foreign Policy",
            "Global Security Studies",
            "International Law & Diplomacy",
            "Conflict Resolution"
        ]
    },
    {
        "name": "Master of Architecture (M.Arch - Sustainable Design)",
        "duration": "2 Years",
        "description": "Standard architectural master degree in green building technology, net-zero energy design, parametric BIM modeling, and urban ecology.",
        "careers": [
            "Principal Architect",
            "Sustainable Design Lead",
            "Urban Consultant"
        ],
        "skills": [
            "AUTOCAD",
            "CAD Modeling",
            "Project Management",
            "Research"
        ],
        "subjects": [
            "Sustainable Building Tech",
            "Parametric Architecture & BIM",
            "Net-Zero Energy Systems",
            "Urban Design & Environment",
            "Advanced Design Seminar"
        ]
    }
],
  "afterPG": [
    {
        "name": "PhD in Computer Science & Artificial Intelligence",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research focused on inventing novel neural architectures, generative models, quantum AI algorithms, and scalable system security.",
        "careers": [
            "Principal AI Scientist",
            "R&D Director",
            "University Professor",
            "Research Lead"
        ],
        "skills": [
            "Research",
            "Academic Writing",
            "Critical Thinking",
            "TensorFlow/PyTorch",
            "Python"
        ],
        "subjects": [
            "Doctoral Research Methodology",
            "Advanced Deep Learning Theory",
            "Neural Architecture Search",
            "Academic Literature Review",
            "Dissertation Defense"
        ]
    },
    {
        "name": "PhD in Artificial Intelligence & Generative Neural Systems",
        "duration": "3-5 Years",
        "description": "Frontier doctoral research in generative AI, large multimodal models, quantum AI algorithms, and alignment safety frameworks.",
        "careers": [
            "Distinguished AI Fellow",
            "GenAI R&D Lead",
            "Chief AI Scientist"
        ],
        "skills": [
            "Research",
            "Academic Writing",
            "Python",
            "TensorFlow/PyTorch",
            "Critical Thinking"
        ],
        "subjects": [
            "Generative Neural Architectures",
            "Multimodal Machine Learning",
            "Quantum AI Algorithms",
            "AI Safety & Alignment Theory",
            "Doctoral Dissertation"
        ]
    },
    {
        "name": "PhD in Quantum Computing & Information Physics",
        "duration": "3-5 Years",
        "description": "Frontier doctoral research in qubit error correction, quantum algorithms, quantum cryptography, and superconducting circuits.",
        "careers": [
            "Principal Quantum Scientist",
            "Quantum Hardware Architect",
            "Research Lead"
        ],
        "skills": [
            "Research",
            "Physics Lab Work",
            "Python",
            "Mathematics",
            "Academic Writing"
        ],
        "subjects": [
            "Quantum Information Theory",
            "Superconducting Qubit Architectures",
            "Quantum Error Correction",
            "Quantum Algorithmic Complexity",
            "Doctoral Dissertation"
        ]
    },
    {
        "name": "PhD in Cyber Security & Cryptographic Protocols",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in post-quantum cryptography, cloud threat modeling, zero-trust architectures, and network defense.",
        "careers": [
            "Chief Information Security Researcher",
            "Cyber Security Director",
            "Professor of Computer Security"
        ],
        "skills": [
            "Research",
            "Academic Writing",
            "Python",
            "AWS Cloud",
            "Troubleshooting"
        ],
        "subjects": [
            "Post-Quantum Cryptography",
            "Cloud Security Formal Verification",
            "Zero-Trust Threat Architectures",
            "Cyber Warfare & Defense",
            "Doctoral Dissertation"
        ]
    },
    {
        "name": "PhD in Mechanical Engineering & Robotics Systems",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in autonomous robotics kinematics, biomechanical systems, smart materials, and computational fluid dynamics (CFD).",
        "careers": [
            "Principal Robotics Scientist",
            "Aerospace R&D Lead",
            "Mechanical Engineering Professor"
        ],
        "skills": [
            "CAD Modeling",
            "MATLAB",
            "Troubleshooting",
            "Research",
            "Academic Writing"
        ],
        "subjects": [
            "Advanced Computational Fluid Dynamics",
            "Robotics Kinematics & Controls",
            "Smart Materials & Nanomechanics",
            "Finite Element Theory",
            "Dissertation Defense"
        ]
    },
    {
        "name": "PhD in Civil & Structural Engineering",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in earthquake resilient megastructures, sustainable concrete materials, and smart transportation networks.",
        "careers": [
            "Principal Structural Scientist",
            "Infrastructure Chief Consultant",
            "Civil Engineering Professor"
        ],
        "skills": [
            "CAD Modeling",
            "Structural Analysis",
            "Troubleshooting",
            "Research",
            "Academic Writing"
        ],
        "subjects": [
            "Non-Linear Structural Analysis",
            "Advanced Geotechnical Engineering",
            "Sustainable Concrete Materials",
            "Disaster Resilient Structures",
            "Dissertation Defense"
        ]
    },
    {
        "name": "PhD in Electrical Engineering & VLSI Systems",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in sub-nanometer chip layout, power grid smart controls, wireless 6G communication, and microelectronics.",
        "careers": [
            "Principal VLSI Scientist",
            "Power Grid R&D Lead",
            "Electrical Engineering Professor"
        ],
        "skills": [
            "Circuit Design",
            "Troubleshooting",
            "MATLAB",
            "Python",
            "Research"
        ],
        "subjects": [
            "Sub-Nanometer VLSI Design",
            "6G Wireless Signal Theory",
            "Power Electronics Dynamics",
            "Microelectronic Fabrication",
            "Dissertation Defense"
        ]
    },
    {
        "name": "PhD in Chemical Engineering & Polymer Science",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in catalytic process synthesis, sustainable biopolymers, petroleum refining optimizations, and process safety.",
        "careers": [
            "Principal Chemical Scientist",
            "Refinery R&D Director",
            "Chemical Engineering Professor"
        ],
        "skills": [
            "Chemistry Labs",
            "Troubleshooting",
            "Research",
            "Academic Writing"
        ],
        "subjects": [
            "Advanced Catalysis Synthesis",
            "Biopolymer Science",
            "Chemical Process Safety Theory",
            "Fluid Reaction Engineering",
            "Dissertation Defense"
        ]
    },
    {
        "name": "PhD in Biotechnology & Molecular Genomics",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in CRISPR gene editing, recombinant protein vaccines, oncology biomarkers, and synthetic biology.",
        "careers": [
            "Principal Scientist",
            "Biotech R&D Director",
            "Genomics Specialist",
            "University Professor"
        ],
        "skills": [
            "PCR Lab Work",
            "Microbiology",
            "Gel Electrophoresis",
            "Research",
            "Academic Writing"
        ],
        "subjects": [
            "Advanced Genomics & Proteomics",
            "CRISPR & Gene Editing Technologies",
            "Biopharmaceutical R&D",
            "Bioethics & Patent Regulations",
            "Dissertation Defense"
        ]
    },
    {
        "name": "PhD in Biomedical Engineering & Neural Implants",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in neural implants, bio-printing organs, microfluidic lab-on-a-chip, and advanced bio-instrumentation.",
        "careers": [
            "Biomedical R&D Director",
            "Neural Implant Scientist",
            "Biomedical Professor"
        ],
        "skills": [
            "CAD Modeling",
            "Clinical Diagnosis",
            "Research",
            "Academic Writing"
        ],
        "subjects": [
            "Advanced Microfluidics",
            "Neural Engineering & Implants",
            "Bioprinting & Biomaterials",
            "Medical Device Translational Research",
            "Doctoral Dissertation"
        ]
    },
    {
        "name": "PhD in Material Science / Physics",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research focusing on semiconductors, quantum materials, nanotech fabrics, and spectroscopic compositions.",
        "careers": [
            "R&D Principal Scientist",
            "Quantum Research Director",
            "Physics Professor",
            "Patent Attorney"
        ],
        "skills": [
            "Research",
            "Physics Lab Work",
            "Academic Writing",
            "Critical Thinking",
            "Patent Filing"
        ],
        "subjects": [
            "Advanced Crystallography",
            "Semiconductor Device Physics",
            "Quantum Materials Characterization",
            "Spectroscopic Diagnostics",
            "Dissertation Defense"
        ]
    },
    {
        "name": "PhD in Clinical Psychology & Behavioral Neuroscience",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in neurodegenerative disease interventions, cognitive brain mapping, and clinical psychopathology.",
        "careers": [
            "Principal Neuroscientist",
            "Clinical Director",
            "Psychology Professor"
        ],
        "skills": [
            "Clinical Diagnosis",
            "Research",
            "Academic Writing",
            "Critical Thinking"
        ],
        "subjects": [
            "Advanced Cognitive Neuroscience",
            "Neuroimaging & Brain Mapping",
            "Clinical Trial Methodologies",
            "Psychopathology Innovation",
            "Dissertation Defense"
        ]
    },
    {
        "name": "PhD in Environmental Science & Climate Change",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in climate mitigation models, carbon sequestration, ecosystem conservation, and environmental policy.",
        "careers": [
            "Chief Sustainability Scientist",
            "Climate Policy Director",
            "Environmental Professor"
        ],
        "skills": [
            "Research",
            "Microbiology",
            "Academic Writing",
            "Critical Thinking"
        ],
        "subjects": [
            "Climate System Modeling",
            "Carbon Sequestration Technologies",
            "Global Environmental Policy",
            "Biodiversity Conservation Theory",
            "Dissertation Defense"
        ]
    },
    {
        "name": "PhD in Renewable Energy & Sustainable Power Systems",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in perovskite solar photovoltaics, green hydrogen production, grid energy storage, and carbon capture.",
        "careers": [
            "Chief Sustainability Scientist",
            "Clean Tech R&D Lead",
            "Renewable Energy Professor"
        ],
        "skills": [
            "Research",
            "CAD Modeling",
            "Troubleshooting",
            "Academic Writing"
        ],
        "subjects": [
            "Perovskite Photovoltaics Research",
            "Hydrogen Energy Technologies",
            "Smart Grid Dynamics & Control",
            "Carbon Capture & Sequestration",
            "Doctoral Dissertation"
        ]
    },
    {
        "name": "PhD in Business Administration & Management (FPM)",
        "duration": "3-5 Years",
        "description": "Fellow Program in Management focusing on strategic leadership, corporate governance, behavioral finance, and supply chain dynamics.",
        "careers": [
            "Management Consultant",
            "Corporate Director",
            "Management Professor",
            "Policy Advisor"
        ],
        "skills": [
            "Research",
            "Academic Writing",
            "Financial Analysis",
            "Leadership",
            "Project Management"
        ],
        "subjects": [
            "Quantitative Research Methods",
            "Behavioral Organizational Studies",
            "Corporate Governance Theory",
            "Strategic Leadership Models",
            "Dissertation Defense"
        ]
    },
    {
        "name": "PhD in Commerce & Financial Economics",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in monetary policy, capital markets, forensic auditing, international trade taxation, and quantitative econometrics.",
        "careers": [
            "Chief Economist",
            "Finance Research Director",
            "Professor of Commerce",
            "Risk Analyst"
        ],
        "skills": [
            "Financial Analysis",
            "Auditing",
            "Research",
            "Academic Writing",
            "Excel"
        ],
        "subjects": [
            "Advanced Econometric Modeling",
            "Empirical Corporate Finance",
            "International Financial Markets",
            "Tax Policy Research",
            "Dissertation Defense"
        ]
    },
    {
        "name": "LL.D. / PhD in Corporate & Cyber Law",
        "duration": "3-5 Years",
        "description": "Highest academic degree in jurisprudence, focusing on international commercial treaties, AI law ethics, intellectual property, and data privacy regulations.",
        "careers": [
            "Senior Legal Counsel",
            "Constitutional Scholar",
            "Supreme Court Practitioner",
            "Legal Professor"
        ],
        "skills": [
            "Corporate Law",
            "Critical Thinking",
            "Academic Writing",
            "Communication"
        ],
        "subjects": [
            "Advanced Jurisprudence",
            "International Intellectual Property Law",
            "Cyber Security & AI Governance",
            "Comparative Commercial Law",
            "Doctoral Legal Thesis"
        ]
    },
    {
        "name": "PhD in Media Studies & Digital Communication",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research examining digital press freedom, political communication, social media algorithms, and investigative journalism ethics.",
        "careers": [
            "Media Research Director",
            "University Professor",
            "Senior Policy Advisor",
            "Chief Press Officer"
        ],
        "skills": [
            "Research",
            "Academic Writing",
            "Content Writing",
            "Public Speaking",
            "Critical Thinking"
        ],
        "subjects": [
            "Qualitative Media Methodologies",
            "Political & Digital Communication Theory",
            "Global Media Ethics & Policy",
            "Sociology of Mass Media",
            "Dissertation Defense"
        ]
    },
    {
        "name": "PhD in Visual Arts & Fine Design",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in contemporary visual design aesthetics, digital typography, museum curation, and human-centered design interaction.",
        "careers": [
            "Creative Research Director",
            "Principal UI/UX Architect",
            "Professor of Fine Arts"
        ],
        "skills": [
            "Research",
            "Figma Design",
            "Creative Writing",
            "Academic Writing",
            "Communication"
        ],
        "subjects": [
            "Advanced Design Research Methods",
            "Contemporary Visual Aesthetics",
            "Human-Computer Interaction (HCI)",
            "Art History & Curation",
            "Thesis & Portfolio Defense"
        ]
    },
    {
        "name": "PhD in Architecture & Sustainable Urban Planning",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in smart city infrastructure modeling, net-zero urban design, and climate resilient architectural materials.",
        "careers": [
            "Principal Urban Research Lead",
            "Architectural Professor",
            "City Policy Advisor"
        ],
        "skills": [
            "AUTOCAD",
            "CAD Modeling",
            "Research",
            "Academic Writing",
            "Project Management"
        ],
        "subjects": [
            "Urban Dynamics & Modeling",
            "Climate Resilient Architecture",
            "Sustainable Infrastructure Theory",
            "Doctoral Design Studio",
            "Dissertation Defense"
        ]
    },
    {
        "name": "PhD in Pharmacy & Pharmaceutical Sciences",
        "duration": "3-5 Years",
        "description": "Advanced doctoral research in nanomedicine targeted delivery, oncological biopharmaceuticals, and pharmacokinetics computational modeling.",
        "careers": [
            "Chief Pharmaceutical Officer",
            "Drug R&D Director",
            "Pharmacy Professor"
        ],
        "skills": [
            "Pharmacology",
            "Chemistry Labs",
            "Research",
            "Academic Writing"
        ],
        "subjects": [
            "Targeted Drug Delivery Research",
            "Computational Pharmacokinetics",
            "Advanced Medicinal Chemistry",
            "Global Drug Regulatory Affairs",
            "Dissertation Defense"
        ]
    }
]
};

// Skill sets suggestions catalog
const skillSuggestions = [
  "Python", "JavaScript", "HTML/CSS", "React.js", "Node.js", "Java", "C++", "SQL", "Machine Learning", "TensorFlow/PyTorch", "AWS Cloud",
  "CAD Modeling", "AUTOCAD", "STAAD Pro", "Circuit Design", "Troubleshooting", "Physics Lab Work", "Site Surveying",
  "Accounting", "Financial Analysis", "Auditing", "GST Filings", "Tally ERP", "Excel", "Digital Marketing", "Project Management",
  "Microbiology", "PCR Lab Work", "Clinical Diagnosis", "Pharmacology",
  "Communication", "Public Speaking", "Teaching", "Research", "Academic Writing", "Creative Writing", "Content Writing", "Leadership", "Teamwork"
];

// Expanded Careers Master Data
const careersData = [];

if (typeof window !== 'undefined') {
  window.qualificationsData = qualificationsData;
  window.coursesCatalog = coursesCatalog;
  window.skillSuggestions = skillSuggestions;
  window.careersData = careersData;
}
