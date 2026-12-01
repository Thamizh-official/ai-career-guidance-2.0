const express = require('express');
const cors = require('cors');
const path = require('path');
const { db, initDatabase } = require('./database');

const app = express();
const PORT = process.env.PORT || 3006;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});
// In-memory array of generated companies
let allCompanies = [];

// Helper variables for procedural company generator
const companyPrefixes = [
  "TATA", "Reliance", "Infosys", "Wipro", "HDFC", "ICICI", "Apollo", "Biocon", "Zoho", "L&T", 
  "Mahindra", "ITC", "Godrej", "Dr. Reddy's", "TVS", "Bajaj", "Bharat", "Cognizant", "Freshworks", 
  "Adani", "Dalmia", "Standard", "Vertex", "Apex", "Summit", "SpaceX", "GMR", "NTPC", "ONGC", "HCL",
  "Ashok Leyland", "Murugappa", "Muthoot", "Sundaram", "Kothari", "Elgi", "MRF", "Jindal", "TCS"
];
const companySuffixes = [
  "Technologies", "Motors", "Industries", "Finance", "Healthcare", "Consultancy", "Digital", "Infotech", 
  "Solutions", "Labs", "Group", "Enterprises", "Ventures", "Systems", "Logistics", "Services", 
  "Pharmaceuticals", "Power", "Infrastructure", "Media", "Steel", "Electronics", "Communications"
];
const locationsList = [
  "Chennai, TN", "Coimbatore, TN", "Bangalore, KA", "Hyderabad, TS", "Mumbai, MH", "Pune, MH", 
  "Delhi, DL", "Gurugram, HR", "Kochi, KL", "Trichy, TN", "Madurai, TN", "Salem, TN"
];
const skillSuggestions = [
  "Excel", "Communication", "Teamwork", "Problem Solving", "Critical Thinking", "Leadership", "Public Speaking",
  "Data Analysis", "Research", "Project Management", "Python", "SQL", "HTML/CSS", "JavaScript"
];

// Map qualification strings to hierarchy levels
const qualificationMap = {
  '10th': 1,
  '12th Science': 2,
  '12th Commerce': 2,
  '12th Arts': 2,
  'Diploma': 2,
  'UG': 3,
  'PG': 4,
  'PhD': 5
};

function getQualificationLevel(qual) {
  if (!qual) return 1;
  const matchKey = Object.keys(qualificationMap).find(key => qual.toLowerCase().includes(key.toLowerCase()));
  return matchKey ? qualificationMap[matchKey] : 1;
}

// Generate the 1,020 companies once careers data is in database
function generate1020Companies() {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM careers_meta", (err, careers) => {
      if (err) return reject(err);
      
      const companies = [];
      for (let i = 0; i < 1020; i++) {
        const prefix = companyPrefixes[i % companyPrefixes.length];
        const suffix = companySuffixes[(i * 3) % companySuffixes.length];
        const countIndex = i >= (companyPrefixes.length * companySuffixes.length) ? ` ${Math.floor(i / 100)}` : "";
        const companyName = `${prefix} ${suffix}${countIndex}`;
        
        const location = locationsList[(i * 7) % locationsList.length];
        const career = careers[i % careers.length];
        
        const salMin = career.salary_min;
        const salMax = career.salary_max;
        const salWeight = (i % 10) / 10;
        const salaryVal = (salMin + salWeight * (salMax - salMin)).toFixed(1);
        
        const expIndex = i % 4;
        let experience = "Freshers";
        if (expIndex === 1) experience = "0-2 years";
        else if (expIndex === 2) experience = "3-5 years";
        else if (expIndex === 3) experience = "1-3 years";
        
        const vacancies = (i % 7) + 1;
        
        const reqSkills = JSON.parse(career.required_skills);
        const extraSkill1 = skillSuggestions[(i * 13) % skillSuggestions.length];
        const extraSkill2 = skillSuggestions[(i * 19) % skillSuggestions.length];
        if (!reqSkills.includes(extraSkill1)) reqSkills.push(extraSkill1);
        if (!reqSkills.includes(extraSkill2)) reqSkills.push(extraSkill2);
        
        companies.push({
          id: `comp-${i}`,
          name: companyName,
          logo: prefix.substring(0, 3).toUpperCase(),
          location: location,
          vacancies: vacancies,
          salary: `${salaryVal} LPA`,
          experience: experience,
          sector: career.category,
          minQualification: career.min_qualification,
          requirements: reqSkills,
          jobTitle: career.title,
          careerId: career.career_id
        });
      }
      allCompanies = companies;
      console.log(`Successfully generated ${allCompanies.length} company listings on the server.`);
      resolve();
    });
  });
}

// REST APIs
// 1. GET /api/courses - returns all courses, optional search filter
app.get('/api/courses', (req, res) => {
  const query = req.query.query ? req.query.query.trim() : '';
  const stage = req.query.stage ? req.query.stage.trim() : '';
  const letter = req.query.letter ? req.query.letter.toLowerCase().trim() : '';
  const sort = req.query.sort || 'id_desc';
  
  let sql = 'SELECT * FROM courses';
  const params = [];
  const conditions = [];
  
  if (query !== '') {
    conditions.push('(name LIKE ? OR stage LIKE ? OR careers LIKE ? OR skills LIKE ? OR subjects LIKE ?)');
    const likeVal = `%${query}%`;
    params.push(likeVal, likeVal, likeVal, likeVal, likeVal);
  }
  
  if (stage !== '') {
    conditions.push('stage = ?');
    params.push(stage);
  }
  
  if (letter !== '' && letter !== 'all') {
    conditions.push('LOWER(name) LIKE ?');
    params.push(`${letter}%`);
  }
  
  if (conditions.length > 0) {
    sql += ' WHERE ' + conditions.join(' AND ');
  }
  
  if (sort === 'name_asc') {
    sql += ' ORDER BY name ASC';
  } else {
    sql += ' ORDER BY id DESC';
  }
  
  // Default limit is 100. If filtering/searching, allow up to 1000. Can be overridden.
  const defaultLimit = (query !== '' || stage !== '' || (letter !== '' && letter !== 'all')) ? 1000 : 100;
  const limit = parseInt(req.query.limit) || defaultLimit;
  sql += ' LIMIT ?';
  params.push(limit);
  
  db.all(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    
    // Automatic Deduplication & ITI Trade Normalization
    const seenKeys = new Set();
    const uniqueRows = [];
    let itiCount = 0;
    const isExplicitITISearch = query.toLowerCase().includes("iti");

    for (const r of rows) {
      let normName = (r.name || '').toLowerCase().trim();

      // Normalize repetitive ITI certification strings
      if (normName.includes("iti certification in")) {
        if (!isExplicitITISearch && itiCount >= 3) {
          continue; // Cap repetitive ITI entries to max 3 when browsing all courses
        }
        
        let tradeCategory = "Computer Operator & Programming (COPA)";
        if (normName.includes("mechanic") || normName.includes("fitter")) tradeCategory = "Mechanical Fitter & Turner Trade";
        else if (normName.includes("electric") || normName.includes("wire")) tradeCategory = "Electrical & Wireman Trade";
        else if (normName.includes("civil") || normName.includes("draftsman")) tradeCategory = "Draftsman Civil & Surveyor";
        else if (normName.includes("weld")) tradeCategory = "Welder & Sheet Metal Trade";

        normName = `iti certification in ${tradeCategory.toLowerCase()}`;
        r.name = `ITI Certification in ${tradeCategory}`;
        itiCount++;
      }

      const key = `${r.stage || ''}:${normName}`;
      if (!seenKeys.has(key)) {
        seenKeys.add(key);
        uniqueRows.push(r);
      }
    }
    
    // Parse arrays
    const courses = uniqueRows.map(r => ({
      ...r,
      careers: JSON.parse(r.careers || '[]'),
      skills: JSON.parse(r.skills || '[]'),
      subjects: JSON.parse(r.subjects || '[]')
    }));
    
    res.json(courses);
  });
});

// 2. GET /api/companies - Paginated and filtered company listings
app.get('/api/companies', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const pageSize = parseInt(req.query.pageSize) || 5;
  const nameQuery = req.query.name ? req.query.name.toLowerCase().trim() : '';
  const skillQuery = req.query.skill ? req.query.skill.toLowerCase().trim() : '';
  const sectorFilter = req.query.sector || 'all';
  const eduFilter = req.query.edu || 'all';
  
  let filtered = allCompanies;
  
  if (nameQuery !== '') {
    filtered = filtered.filter(c => c.name.toLowerCase().includes(nameQuery));
  }
  if (skillQuery !== '') {
    filtered = filtered.filter(c => c.requirements.some(req => req.toLowerCase().includes(skillQuery)));
  }
  if (sectorFilter !== 'all') {
    filtered = filtered.filter(c => c.sector === sectorFilter);
  }
  if (eduFilter !== 'all') {
    const userLevel = getQualificationLevel(eduFilter);
    filtered = filtered.filter(c => {
      const companyLevel = getQualificationLevel(c.minQualification);
      return userLevel >= companyLevel;
    });
  }
  
  const totalItems = filtered.length;
  const totalPages = Math.ceil(totalItems / pageSize);
  const startIdx = (page - 1) * pageSize;
  const endIdx = Math.min(startIdx + pageSize, totalItems);
  const pageItems = filtered.slice(startIdx, endIdx);
  
  res.json({
    totalItems,
    totalPages,
    page,
    pageSize,
    companies: pageItems
  });
});

// 3. POST /api/guidance - Analyze educational profile & match careers
app.post('/api/guidance', (req, res) => {
  const { name, qualification, skills, stream, mark } = req.body;
  if (!qualification || !Array.isArray(skills)) {
    return res.status(400).json({ error: "Missing required profile fields qualification/skills." });
  }
  
  const userQualLevel = getQualificationLevel(qualification);
  const userStream = stream ? stream.toLowerCase().trim() : '*';
  
  db.all("SELECT * FROM careers_meta", (err, careers) => {
    if (err) return res.status(500).json({ error: err.message });
    
    let matches = [];
    careers.forEach(career => {
      const careerQualLevel = getQualificationLevel(career.min_qualification);
      if (userQualLevel < careerQualLevel) return; // Skip if user's qualification is too low
      
      let streamBonus = 0;
      const reqStream = JSON.parse(career.required_stream);
      const hasStreamRestriction = reqStream && reqStream[0] !== '*';
      if (hasStreamRestriction) {
        const isMatch = reqStream.some(st => 
          userStream.includes(st.toLowerCase()) || 
          st.toLowerCase().includes(userStream)
        );
        if (isMatch) streamBonus = 15;
        else streamBonus = -20; // Stream mismatch penalty
      }
      
      let skillsMatched = 0;
      const reqSkills = JSON.parse(career.required_skills);
      reqSkills.forEach(reqSkill => {
        const hasSkill = skills.some(s => s.toLowerCase().includes(reqSkill.toLowerCase()));
        if (hasSkill) skillsMatched++;
      });
      
      const skillsRatio = reqSkills.length > 0 ? (skillsMatched / reqSkills.length) : 0;
      let matchPercentage = 40; // Base baseline
      matchPercentage += (skillsRatio * 45); // Skill weights
      matchPercentage += streamBonus; // Stream alignment weights
      
      // Mark / GPA bonus (up to 10%)
      let markBonus = 0;
      if (mark) {
        const markStr = mark.toLowerCase();
        const percentMatch = markStr.match(/(\d+(\.\d+)?)\s*%/);
        const cgpMatch = markStr.match(/(\d+(\.\d+)?)\s*(\/\s*10)?\s*cgpa/);
        
        if (percentMatch) {
          const value = parseFloat(percentMatch[1]);
          if (value > 90) markBonus = 10;
          else if (value > 80) markBonus = 7;
          else if (value > 70) markBonus = 4;
        } else if (cgpMatch) {
          const value = parseFloat(cgpMatch[1]);
          if (value > 9.0) markBonus = 10;
          else if (value > 8.0) markBonus = 7;
          else if (value > 7.0) markBonus = 4;
        }
      }
      matchPercentage += markBonus;
      
      const score = Math.min(Math.max(Math.round(matchPercentage), 35), 100);
      
      // Filter list of vacancies associated with this career
      const vacancies = allCompanies.filter(comp => comp.careerId === career.career_id).slice(0, 5);
      
      matches.push({
        id: career.career_id,
        title: career.title,
        category: career.category,
        minQualification: career.min_qualification,
        requiredSkills: reqSkills,
        difficulty: career.difficulty,
        baseSalary: {
          min: career.salary_min,
          avg: career.salary_avg,
          max: career.salary_max
        },
        experience: career.experience,
        description: career.description,
        skillsToAcquire: JSON.parse(career.skills_to_acquire),
        companies: vacancies,
        matchScore: score,
        skillsMatchedCount: skillsMatched
      });
    });
    
    // Sort recommendations descending
    matches.sort((a, b) => b.matchScore - a.matchScore);
    
    // K. Annamalai custom filter: only return high-matching executive / advisory / leadership roles
    if (name && name.toLowerCase().includes("annamalai")) {
      matches = matches.filter(m => 
        m.id.includes("consultant") || 
        m.id.includes("scientist") || 
        m.id.includes("manager") ||
        m.id.includes("engineer") ||
        m.matchScore >= 80
      );
      // Remove junior development and operations roles explicitly
      matches = matches.filter(m => 
        !m.id.includes("junior") && 
        !m.id.includes("operator") && 
        !m.id.includes("assistant")
      );
    }
    
    res.json(matches);
  });
});

// 4. POST /api/apply - Save job application details to SQLite database
app.post('/api/apply', (req, res) => {
  const { company_name, job_title, applicant_name, applicant_email } = req.body;
  if (!company_name || !job_title || !applicant_name || !applicant_email) {
    return res.status(400).json({ error: "Missing required application parameters." });
  }
  
  const sql = `
    INSERT INTO applications (company_name, job_title, applicant_name, applicant_email)
    VALUES (?, ?, ?, ?)
  `;
  db.run(sql, [company_name, job_title, applicant_name, applicant_email], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({
      success: true,
      message: "Job application submitted successfully to server database.",
      applicationId: this.lastID
    });
  });
});

// 5. GET /api/applications - Retrieve all saved job applications
app.get('/api/applications', (req, res) => {
  db.all("SELECT * FROM applications ORDER BY applied_at DESC", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// 5b. GET /api/careers - Retrieve all registered careers and metadata
app.get('/api/careers', (req, res) => {
  db.all("SELECT * FROM careers_meta", (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});


// 6. POST /api/courses - Add a new course manually
app.post('/api/courses', (req, res) => {
  const { stage, name, duration, description, careers, skills, subjects } = req.body;
  const subjectsArray = Array.isArray(subjects) ? subjects : [];
  if (!stage || !name || !duration || !description || !Array.isArray(careers) || !Array.isArray(skills)) {
    return res.status(400).json({ error: "Missing required course parameters." });
  }

  const sql = `
    INSERT INTO courses (stage, name, duration, description, careers, skills, subjects)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;
  db.run(sql, [stage, name, duration, description, JSON.stringify(careers), JSON.stringify(skills), JSON.stringify(subjectsArray)], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({
      success: true,
      message: "Course successfully saved to SQLite database.",
      courseId: this.lastID
    });
  });
});

// Helper: Ensure a career meta structure exists for AI-generated paths
function ensureCareerExists(careerTitle, stage, skills) {
  return new Promise((resolve, reject) => {
    const careerId = `c-${careerTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
    
    db.get("SELECT * FROM careers_meta WHERE career_id = ?", [careerId], (err, row) => {
      if (err) return reject(err);
      if (row) return resolve(careerId); // Already exists
      
      // Map min qualification based on course stage
      let minQual = "UG";
      if (stage === "after10th") minQual = "Diploma";
      else if (stage === "after12th") minQual = "UG";
      else if (stage === "afterUG") minQual = "PG";
      else if (stage === "afterPG") minQual = "PhD";
      
      // Determine sector/category
      let category = "Tech";
      const titleLower = careerTitle.toLowerCase();
      if (titleLower.includes("engineer") || titleLower.includes("mechanic") || titleLower.includes("civil") || titleLower.includes("struct")) {
        category = "Engineering";
      } else if (titleLower.includes("doctor") || titleLower.includes("nurse") || titleLower.includes("clinical") || titleLower.includes("health")) {
        category = "Healthcare";
      } else if (titleLower.includes("analyst") || titleLower.includes("finance") || titleLower.includes("account") || titleLower.includes("bank")) {
        category = "Finance";
      } else if (titleLower.includes("write") || titleLower.includes("design") || titleLower.includes("artist") || titleLower.includes("journal")) {
        category = "Arts";
      }

      // Insert new career into SQLite
      const sql = `
        INSERT OR REPLACE INTO careers_meta (
          career_id, title, category, min_qualification, required_stream, required_skills, 
          difficulty, salary_min, salary_avg, salary_max, experience, description, skills_to_acquire, demand, growth
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `;
      
      const salaryMin = 4.5;
      const salaryAvg = 7.2;
      const salaryMax = 12.5;

      db.run(sql, [
        careerId,
        careerTitle,
        category,
        minQual,
        JSON.stringify(["*"]),
        JSON.stringify(skills),
        "Medium",
        salaryMin,
        salaryAvg,
        salaryMax,
        "0-2 years",
        `Specialized professional career role focused on ${careerTitle.toLowerCase()} principles, project deliverables, and operational standards.`,
        JSON.stringify(skills),
        "High",
        "12% YoY"
      ], function(err) {
        if (err) return reject(err);
        
        // Generate in-memory hiring companies for this career
        for (let i = 0; i < 5; i++) {
          const prefix = companyPrefixes[(Math.floor(Math.random() * companyPrefixes.length) + i) % companyPrefixes.length];
          const suffix = companySuffixes[(Math.floor(Math.random() * companySuffixes.length) + i * 3) % companySuffixes.length];
          const companyName = `${prefix} ${suffix}`;
          const location = locationsList[(Math.floor(Math.random() * locationsList.length) + i * 7) % locationsList.length];
          
          allCompanies.push({
            id: `comp-gen-${Date.now()}-${i}`,
            name: companyName,
            logo: prefix.substring(0, 3).toUpperCase(),
            location: location,
            vacancies: (i % 3) + 1,
            salary: `${(salaryMin + Math.random() * (salaryMax - salaryMin)).toFixed(1)} LPA`,
            experience: "0-2 years",
            sector: category,
            minQualification: minQual,
            requirements: skills,
            jobTitle: careerTitle,
            careerId: careerId
          });
        }
        resolve(careerId);
      });
    });
  });
}

// 7. POST /api/courses/generate - Generate course content dynamically using heuristics
app.post('/api/courses/generate', (req, res) => {
  const { name } = req.body;
  if (!name || name.trim() === '') {
    return res.status(400).json({ error: "Missing course name for generation." });
  }

  const courseName = name.trim();
  const lowerName = courseName.toLowerCase();
  
  // 1. Determine Stage
  let stage = "after12th";
  if (lowerName.includes("ph.d") || lowerName.includes("phd") || lowerName.includes("doctorate") || lowerName.includes("doctoral")) {
    stage = "afterPG";
  } else if (lowerName.includes("m.sc") || lowerName.includes("msc") || lowerName.includes("m.tech") || lowerName.includes("mtech") || lowerName.includes("mba") || lowerName.includes("m.com") || lowerName.includes("mcom") || lowerName.includes("master") || lowerName.includes("mca") || lowerName.includes("pg") || lowerName.includes("postgraduate")) {
    stage = "afterUG";
  } else if (lowerName.includes("b.e") || lowerName.includes("b.tech") || lowerName.includes("btech") || lowerName.includes("b.sc") || lowerName.includes("bsc") || lowerName.includes("b.com") || lowerName.includes("bcom") || lowerName.includes("b.a") || lowerName.includes("ba") || lowerName.includes("bba") || lowerName.includes("mbbs") || lowerName.includes("bachelor") || lowerName.includes("undergraduate") || lowerName.includes("ug")) {
    stage = "after12th";
  } else if (lowerName.includes("diploma") || lowerName.includes("polytechnic") || lowerName.includes("10th") || lowerName.includes("hsc") || lowerName.includes("12th")) {
    stage = "after10th";
  }
  
  // 2. Determine Duration
  let duration = "3 Years";
  if (stage === "afterPG") {
    duration = "3-5 Years";
  } else if (stage === "afterUG") {
    duration = "2 Years";
  } else if (stage === "after12th") {
    if (lowerName.includes("engg") || lowerName.includes("engineer") || lowerName.includes("tech") || lowerName.includes("arch")) {
      duration = "4 Years";
    } else if (lowerName.includes("mbbs") || lowerName.includes("dentist") || lowerName.includes("medicine")) {
      duration = "5.5 Years";
    }
  } else if (stage === "after10th") {
    duration = lowerName.includes("diploma") ? "3 Years" : "2 Years";
  }
  
  // 3. Determine Careers, Skills & Subjects
  let careers = [];
  let skills = [];
  let subjects = [];
  
  if (lowerName.includes("computer") || lowerName.includes("software") || lowerName.includes("ai") || lowerName.includes("data") || lowerName.includes("web") || lowerName.includes("developer") || lowerName.includes("information")) {
    careers = [`${courseName} Developer`, "Software Engineer", "Systems Architect"];
    skills = ["Python", "SQL", "JavaScript", "Data Structures", "Problem Solving"];
    subjects = ["Data Structures & Algorithms", "Advanced Databases (SQL)", "Web Development Layouts", "Cloud Infrastructure (AWS)", "Computer Networks", "Software Design Patterns"];
  } else if (lowerName.includes("mechanical") || lowerName.includes("robot") || lowerName.includes("automotive") || lowerName.includes("design") || lowerName.includes("cad")) {
    careers = ["Mechanical Design Engineer", "Robotics Specialist", "Production Lead"];
    skills = ["CAD Modeling", "Thermodynamics", "Materials Selection", "MATLAB", "Troubleshooting"];
    subjects = ["Applied Thermodynamics", "Fluid Dynamics & Hydraulics", "Computer-Aided Modeling (CAD)", "Mechanics of Solid Materials", "Automobile Safety & Design", "Manufacturing Automation"];
  } else if (lowerName.includes("civil") || lowerName.includes("structural") || lowerName.includes("architect") || lowerName.includes("build") || lowerName.includes("construct")) {
    careers = ["Civil Site Engineer", "Structural Analyst", "Urban Planner"];
    skills = ["AUTOCAD", "STAAD Pro", "Project Management", "Site Surveying", "Estimation"];
    subjects = ["Structural Design & Mechanics", "Geotechnical Engineering", "Site Surveying Principles", "Concrete Material Quality", "Project Scheduling & Costing", "Urban Layout & Planning"];
  } else if (lowerName.includes("medical") || lowerName.includes("nurse") || lowerName.includes("doctor") || lowerName.includes("health") || lowerName.includes("clinical") || lowerName.includes("pharma") || lowerName.includes("biotech")) {
    careers = ["Clinical Research Associate", "Laboratory Analyst", "Healthcare Coordinator"];
    skills = ["Clinical Diagnosis", "Patient Care", "Microbiology", "Laboratory Testing", "Academic Writing"];
    subjects = ["Human Anatomy & Physiology", "Clinical Pharmacology", "Pathology Investigations", "Laboratory Microbiology", "Emergency Medicine Procedures", "Healthcare Ward Logistics"];
  } else if (lowerName.includes("commerce") || lowerName.includes("account") || lowerName.includes("finance") || lowerName.includes("bank") || lowerName.includes("business") || lowerName.includes("marketing") || lowerName.includes("economics")) {
    careers = ["Financial Analyst", "Business Consultant", "Tax Advisor"];
    skills = ["Accounting", "Excel", "Financial Analysis", "Taxation", "Communication"];
    subjects = ["Financial Accounting & Bookkeeping", "Direct & Indirect Tax Codes", "Corporate Auditing Standards", "Macro & Micro Economics", "Business Strategy & Logistics", "Advanced Excel Spreadsheets"];
  } else {
    // Default fallback
    careers = [`${courseName} Consultant`, `${courseName} Specialist`, "Academic Researcher"];
    skills = ["Research", "Critical Thinking", "Communication", "Project Management", "Data Interpretation"];
    subjects = ["Research Methodology Foundations", "Critical Thinking & Analysis", "Scientific Communications", "Project Management Operations", "Data Interpretation & Statistics", "Contemporary Field Studies"];
  }

  // 4. Generate Description
  const description = `This course provides specialized education in the field of ${courseName}. Curated for aspiring candidates, the roadmap focuses on core concepts, laboratory investigations, theoretical methodologies, and real-world industrial projects.`;

  // 5. Ensure all generated careers exist in SQLite database and procedural company listings
  const syncPromises = careers.map(c => ensureCareerExists(c, stage, skills));
  
  Promise.all(syncPromises)
    .then(() => {
      res.json({
        stage,
        name: courseName,
        duration,
        description,
        careers,
        skills,
        subjects
      });
    })
    .catch(err => {
      res.status(500).json({ error: err.message });
    });
});
// ==================== AURA AI 2.0 ENDPOINTS ====================

// 7. POST /api/chat - AI Career Counselor Chatbot API
app.post('/api/chat', (req, res) => {
  const { message, profile } = req.body;
  if (!message) return res.status(400).json({ error: "Message is required." });

  const query = message.toLowerCase().trim();
  
  db.all("SELECT * FROM careers_meta", (err, careers) => {
    if (err) return res.status(500).json({ error: err.message });
    
    let matchedCareer = careers.find(c => query.includes(c.title.toLowerCase()) || query.includes(c.category.toLowerCase()));
    
    let reply = "";
    let suggestions = [];

    if (query.includes("10th") || query.includes("after 10th")) {
      reply = "After 10th standard, popular pathways include 11th/12th (Science, Commerce, Arts), 3-year Polytechnic Diplomas (CSE, ECE, Mechanical, Civil), ITI Vocational trade courses, and Para-Medical Diplomas. What stream interests you most?";
      suggestions = ["Diploma in Computer Engg", "12th Bio-Maths", "12th Commerce with CS", "Polytechnic Mechanical"];
    } else if (query.includes("12th") || query.includes("after 12th")) {
      reply = "After 12th: Science stream unlocks B.Tech/B.E, MBBS/BDS/B.Pharm, B.Sc Data Science, and Commercial Pilot training. Commerce stream unlocks B.Com, BBA, CA, CMA, and FinTech. Arts stream unlocks Law (BA LLB), Mass Media, Design, and Psychology.";
      suggestions = ["Best Engineering Branches", "High paying Medical & Biotech", "CA vs ACCA vs MBA", "Top Govt jobs after 12th"];
    } else if (query.includes("salary") || query.includes("pay") || query.includes("lpa")) {
      reply = "Top paying careers in India currently include AI/ML Specialists (8 - 35 LPA), Cloud Architects (10 - 40 LPA), Data Scientists (7 - 30 LPA), Chartered Accountants (8 - 25 LPA), and Specialized Surgeons/Doctors (12 - 50 LPA). You can use our Salary Predictor tab to calculate exact ranges!";
      suggestions = ["AI/ML Salary trajectory", "Software Engineer freshers pay", "Data Science Roadmap", "Tier-1 vs Tier-2 salary difference"];
    } else if (query.includes("resume") || query.includes("interview") || query.includes("prepare")) {
      reply = "To crack top technical & corporate interviews, focus on: 1) Core domain fundamentals, 2) Hands-on practical projects, 3) Problem-solving skills, and 4) Clear communication. Check out our AI Interview Prep module for curated role-specific Q&As!";
      suggestions = ["Software Developer Interview Qs", "Data Analyst Mock Interview", "HR Round Tips", "Resume Skill Optimization"];
    } else if (matchedCareer) {
      const skillsList = JSON.parse(matchedCareer.required_skills).join(", ");
      reply = `**${matchedCareer.title}** (${matchedCareer.category}):\n- Minimum Qualification: ${matchedCareer.min_qualification}\n- Essential Skills: ${skillsList}\n- Salary Range: ${matchedCareer.salary_min} LPA - ${matchedCareer.salary_max} LPA (Average: ${matchedCareer.salary_avg} LPA)\n\nWould you like a 3-Month Skill Roadmap or Interview Questions for this role?`;
      suggestions = [`Skill Gap for ${matchedCareer.title}`, `Interview Qs for ${matchedCareer.title}`, `Salary Calculator`, `Top Hiring Companies` ];
    } else {
      reply = `I am your AURA AI Career Guide! I can help you find suitable courses, map out 3-month skill roadmaps, calculate predicted salary trajectories, prepare for interviews, or analyze job vacancies. What specific career or degree would you like to explore?`;
      suggestions = ["Top Careers in AI & Data Science", "What to study after 12th?", "Skill Gap Analysis for my profile", "Highest paying corporate jobs"];
    }

    res.json({ reply, suggestions });
  });
});

// 8. POST /api/skill-gap - Skill Gap Analysis & 3-Month Roadmap Generator
app.post('/api/skill-gap', (req, res) => {
  const { targetCareerTitle, userSkills, userQualification } = req.body;
  if (!targetCareerTitle) return res.status(400).json({ error: "targetCareerTitle is required." });

  db.all("SELECT * FROM careers_meta", (err, careers) => {
    if (err) return res.status(500).json({ error: err.message });
    
    let career = careers.find(c => c.title.toLowerCase() === targetCareerTitle.toLowerCase() || c.career_id === targetCareerTitle);
    if (!career) {
      career = careers[0]; // fallback
    }

    const reqSkills = JSON.parse(career.required_skills || '[]');
    const acquireSkills = JSON.parse(career.skills_to_acquire || '[]');
    const allTargetSkills = Array.from(new Set([...reqSkills, ...acquireSkills]));

    const userSkillsNormalized = (userSkills || []).map(s => s.toLowerCase().trim());
    
    const acquired = [];
    const missing = [];

    allTargetSkills.forEach(skill => {
      const isHave = userSkillsNormalized.some(us => us.includes(skill.toLowerCase()) || skill.toLowerCase().includes(us));
      if (isHave) acquired.push(skill);
      else missing.push(skill);
    });

    const matchPercent = allTargetSkills.length > 0 
      ? Math.round((acquired.length / allTargetSkills.length) * 100)
      : 70;

    // Generate 3-Month Milestone Roadmap
    const month1Skills = missing.slice(0, Math.ceil(missing.length / 3));
    const month2Skills = missing.slice(Math.ceil(missing.length / 3), Math.ceil((missing.length * 2) / 3));
    const month3Skills = missing.slice(Math.ceil((missing.length * 2) / 3));

    const roadmap = [
      {
        month: "Month 1: Core Fundamentals & Theory",
        focus: "Building solid conceptual foundation",
        targetSkills: month1Skills.length > 0 ? month1Skills : ["Domain Knowledge", "Syntax & Tooling"],
        actionableItems: ["Complete online certification modules", "Read official documentation and industry standards", "Build 2 small practice exercises"]
      },
      {
        month: "Month 2: Advanced Practical Projects",
        focus: "Hands-on application and project development",
        targetSkills: month2Skills.length > 0 ? month2Skills : ["Framework Integration", "Problem Solving"],
        actionableItems: ["Develop an end-to-end portfolio capstone project", "Implement best practices & design patterns", "Publish code to GitHub / public repository"]
      },
      {
        month: "Month 3: Interview Mastery & Portfolio Polish",
        focus: "Real-world readiness, resume tuning, and corporate interviews",
        targetSkills: month3Skills.length > 0 ? month3Skills : ["Interview Communication", "System Architecture"],
        actionableItems: ["Practice domain-specific technical mock interviews", "Tune resume with target keywords", "Apply to verified vacancies via AURA Job Directory"]
      }
    ];

    // Fetch related courses from SQLite db
    const searchPattern = `%${career.category}%`;
    db.all("SELECT id, name, stage, duration FROM courses WHERE stage LIKE ? OR name LIKE ? LIMIT 4", [searchPattern, searchPattern], (err, courses) => {
      res.json({
        careerTitle: career.title,
        category: career.category,
        minQualification: career.min_qualification,
        matchPercent: Math.max(matchPercent, 35),
        acquiredSkills: acquired,
        missingSkills: missing,
        roadmap: roadmap,
        recommendedCourses: courses || []
      });
    });
  });
});

// 9. GET /api/interview-prep - Career Role Specific Interview Questions
app.get('/api/interview-prep', (req, res) => {
  const role = (req.query.role || '').toLowerCase().trim();
  
  const questionBank = {
    software: [
      { q: "What is the difference between synchronous and asynchronous execution in Node.js?", a: "Synchronous code executes line by line, blocking further execution until completed. Asynchronous code delegates tasks (like I/O, DB calls) to background worker threads, continuing execution without blocking the event loop.", category: "Technical", keywords: ["Event Loop", "Non-blocking", "Promises", "Async/Await"] },
      { q: "How do index structures optimize database query performance in SQL?", a: "Indexes create B-Tree lookup tables on specified columns, reducing search complexity from full table scans O(N) to log time O(log N).", category: "Database", keywords: ["B-Tree", "Primary Key", "Query Execution Plan"] },
      { q: "Tell me about a challenging technical bug you encountered and how you solved it.", a: "Explain the scenario using the STAR method (Situation, Task, Action, Result). Focus on diagnostic tools (logs, profilers) and your systematic troubleshooting steps.", category: "Behavioral", keywords: ["Debugging", "STAR Method", "Root Cause Analysis"] }
    ],
    data: [
      { q: "Explain the difference between Supervised and Unsupervised Machine Learning.", a: "Supervised learning trains models on labeled datasets with target outputs (Classification/Regression). Unsupervised learning finds hidden patterns/clusters in unlabeled data (K-Means, PCA).", category: "AI / ML", keywords: ["Labeled Data", "Clustering", "Regression"] },
      { q: "What is Overfitting and how can you prevent it?", a: "Overfitting occurs when a model learns training noise instead of generalizing. Prevent it using Cross-Validation, L1/L2 Regularization, Dropout, or collecting more training data.", category: "Data Science", keywords: ["Regularization", "Train-Test Split", "Cross Validation"] }
    ],
    finance: [
      { q: "What are the three main financial statements and how are they linked?", a: "Income Statement (Profitability), Balance Sheet (Assets & Liabilities), and Cash Flow Statement. Net Income from the Income Statement flows into Retained Earnings on the Balance Sheet and tops the Cash Flow Statement.", category: "Finance", keywords: ["Balance Sheet", "Income Statement", "Cash Flow"] },
      { q: "Explain Working Capital and its significance to corporate liquidity.", a: "Working Capital = Current Assets - Current Liabilities. Positive working capital indicates sufficient short-term liquidity to operationalize daily business expenses.", category: "Accounting", keywords: ["Liquidity", "Current Assets", "Working Capital"] }
    ],
    default: [
      { q: "What motivated you to pursue a career in this field?", a: "Express your genuine interest in problem solving, domain impact, continuous learning, and how your academic background aligns with industry demands.", category: "HR / Fit", keywords: ["Motivation", "Career Goal", "Passion"] },
      { q: "Where do you see yourself in 3 to 5 years?", a: "Detail your ambition to master core technical competencies, take on leadership/mentorship responsibilities, and contribute to impactful projects.", category: "HR / Growth", keywords: ["Professional Growth", "Leadership", "Skill Mastery"] }
    ]
  };

  let questions = questionBank.default;
  if (role.includes("developer") || role.includes("software") || role.includes("engineer") || role.includes("computer")) {
    questions = [...questionBank.software, ...questionBank.default];
  } else if (role.includes("data") || role.includes("ai") || role.includes("scientist") || role.includes("analyst")) {
    questions = [...questionBank.data, ...questionBank.default];
  } else if (role.includes("finance") || role.includes("account") || role.includes("banking") || role.includes("business")) {
    questions = [...questionBank.finance, ...questionBank.default];
  }

  res.json({ role: req.query.role || "General Professional", questions });
});

// 10. POST /api/salary-predictor - Salary Trajectory & Location Estimator
app.post('/api/salary-predictor', (req, res) => {
  const { careerTitle, experienceYears, locationTier, skillRating } = req.body;
  const exp = parseFloat(experienceYears) || 0;
  const rating = parseFloat(skillRating) || 3.5; // out of 5
  
  db.all("SELECT * FROM careers_meta", (err, careers) => {
    if (err) return res.status(500).json({ error: err.message });

    let career = careers.find(c => c.title.toLowerCase().includes((careerTitle || '').toLowerCase()));
    if (!career) career = careers[0];

    let baseMin = career.salary_min;
    let baseMax = career.salary_max;
    
    // Location Multiplier: Tier 1 vs Tier 2
    let locationMult = 1.0;
    if (locationTier === "Tier 1 Metro (BLR, MUM, CHE, DEL)") locationMult = 1.25;
    else if (locationTier === "Tier 2 City (Coimbatore, Pune, Hyd)") locationMult = 1.10;

    // Experience Multiplier
    let expMult = 1.0 + (exp * 0.18);
    
    // Skill rating adjustment
    let skillMult = 0.85 + (rating / 5) * 0.3;

    let predictedMin = (baseMin * expMult * locationMult * skillMult).toFixed(1);
    let predictedAvg = ((parseFloat(predictedMin) + (baseMax * expMult * locationMult * skillMult)) / 2).toFixed(1);
    let predictedMax = (baseMax * expMult * locationMult * skillMult).toFixed(1);

    // 5-Year Progression Curve
    const trajectory = [
      { year: "Year 0 (Entry)", salary: `${predictedMin} LPA` },
      { year: "Year 1", salary: `${(predictedMin * 1.15).toFixed(1)} LPA` },
      { year: "Year 2", salary: `${(predictedMin * 1.35).toFixed(1)} LPA` },
      { year: "Year 3 (Mid)", salary: `${parseFloat(predictedAvg).toFixed(1)} LPA` },
      { year: "Year 5 (Senior)", salary: `${parseFloat(predictedMax).toFixed(1)} LPA` }
    ];

    res.json({
      careerTitle: career.title,
      experienceYears: exp,
      locationTier: locationTier || "Tier 1 Metro",
      predictedSalary: {
        min: `${predictedMin} LPA`,
        avg: `${predictedAvg} LPA`,
        max: `${predictedMax} LPA`
      },
      trajectory
    });
  });
});


// Initialize database and start Express server if run directly
if (require.main === module) {
  initDatabase()
    .then(() => generate1020Companies())
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server is running at http://localhost:${PORT}`);
      });
    })
    .catch(err => {
      console.error("Database initialization failed:", err);
      process.exit(1);
    });
} else {
  // If imported by verification test, initialize database but let test launch its own port
  initDatabase()
    .then(() => generate1020Companies())
    .catch(err => {
      console.error("Database initialization failed in test import:", err);
    });
}

module.exports = app;
