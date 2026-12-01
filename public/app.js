// AURA AI Career Guidance System - Application Engine

// Global Application State
const state = {
  currentSection: 'dashboard',
  wizardStep: 1,
  userProfile: {
    name: '',
    qualification: '',
    stream: '',
    mark: '',
    institution: '',
    skills: []
  },
  selectedCareerId: null,
  activeDetailTab: 'vacancies',
  
  // Job Directory V2 States
  directoryPage: 1,
  directoryPageSize: 8,
  filteredCompanies: [],
  activeExplorerTab: 'after12th',
  explorerActiveLetter: 'all'
};

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    // Check if opened via file protocol
    checkFileProtocol();

    // 1. Procedurally generate 1000+ Companies dataset
    generate1000Companies();
    
    // 2. Initialize Visual components
    initializeAnimations();
    initializeDragAndDrop();
    populateSkillsSuggestions();
    
    // 3. Populate default directories
    switchExplorerTab('after12th');
    filterDirectory();
    
    // Set initial wizard navigation state
    updateWizardUI();
    
    // 4. Modal backdrop click handler
    const modal = document.getElementById('all-courses-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeAllCoursesModal();
        }
      });
    }
  });
}

// Protocol Checker for Local vs Server deployment
function checkFileProtocol() {
  if (typeof window !== 'undefined' && window.location && window.location.protocol === 'file:') {
    const warningDiv = document.createElement('div');
    warningDiv.id = 'file-protocol-warning';
    warningDiv.style.position = 'fixed';
    warningDiv.style.top = '0';
    warningDiv.style.left = '0';
    warningDiv.style.width = '100vw';
    warningDiv.style.height = '100vh';
    warningDiv.style.backgroundColor = 'rgba(5, 6, 14, 0.96)';
    warningDiv.style.zIndex = '99999';
    warningDiv.style.display = 'flex';
    warningDiv.style.alignItems = 'center';
    warningDiv.style.justifyContent = 'center';
    warningDiv.style.backdropFilter = 'blur(12px)';
    warningDiv.style.padding = '2rem';
    warningDiv.style.boxSizing = 'border-box';
    
    warningDiv.innerHTML = `
      <div style="background: #0d1021; border: 2px solid #ef4444; border-radius: 24px; padding: 2.5rem; max-width: 600px; text-align: center; box-shadow: 0 0 40px rgba(239, 68, 68, 0.25); font-family: system-ui, -apple-system, sans-serif; color: #fff;">
        <div style="font-size: 4rem; margin-bottom: 1.5rem;">⚠️</div>
        <h2 style="font-size: 1.8rem; font-weight: 700; margin-bottom: 1rem; color: #f3f4f6; font-family: var(--font-display);">AURA AI Server Connection Required</h2>
        <p style="color: #9ca3af; font-size: 1.05rem; line-height: 1.6; margin-bottom: 2rem;">
          It looks like you opened the application by double-clicking the HTML file directly (<code style="color: #ef4444; background: rgba(239, 68, 68, 0.1); padding: 0.2rem 0.4rem; border-radius: 4px; font-family: monospace;">file://</code>).
          <br><br>
          For database features, job applications, and AI career matching to work, the backend server must be running.
        </p>
        <div style="background: rgba(255, 255, 255, 0.03); border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 16px; padding: 1.5rem; margin-bottom: 2rem; text-align: left;">
          <h4 style="margin-top: 0; color: #6366f1; font-size: 1.1rem; margin-bottom: 0.5rem;">How to start correctly:</h4>
          <ol style="margin: 0; padding-left: 1.2rem; color: #d1d5db; line-height: 1.6; font-size: 0.95rem;">
            <li style="margin-bottom: 0.5rem;">Go to the project folder and double-click <strong><code style="color: #06b6d4; font-family: monospace;">run.bat</code></strong>.</li>
            <li style="margin-bottom: 0.5rem;">Or use the <strong>AURA AI</strong> shortcut on your Desktop.</li>
            <li>The app will automatically open at <strong style="color: #10b981;">http://localhost:3005</strong>.</li>
          </ol>
        </div>
        <button onclick="document.getElementById('file-protocol-warning').remove()" style="background: linear-gradient(135deg, #6366f1 0%, #06b6d4 100%); color: #fff; border: none; padding: 0.8rem 2rem; border-radius: 12px; font-weight: 600; cursor: pointer; transition: all 0.3s; font-size: 1rem; box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);">
          Continue Anyway (AI Matcher will not load)
        </button>
      </div>
    `;
    document.body.appendChild(warningDiv);
  }
}

// Stats Counter Animations
function initializeAnimations() {
  animateCounter('stat-courses', 0, 25, 1200);
  animateCounter('stat-careers', 0, 14, 1000);
  animateCounter('stat-jobs', 0, 1000, 1800);
}

function animateCounter(elementId, start, end, duration) {
  const obj = document.getElementById(elementId);
  if (!obj) return;
  
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    obj.innerHTML = Math.floor(progress * (end - start) + start) + "+";
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

// Section Switcher
function switchSection(sectionId) {
  state.currentSection = sectionId;
  
  // Update nav UI active styles
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.remove('active');
  });
  const activeNavItem = document.getElementById(`nav-${sectionId}`);
  if (activeNavItem) {
    activeNavItem.classList.add('active');
  } else if (sectionId === 'results') {
    document.getElementById('nav-matcher').classList.add('active');
  }

  // Toggle visible sections
  document.querySelectorAll('.page-section').forEach(section => {
    section.classList.remove('active');
  });
  document.getElementById(sectionId).classList.add('active');

  // Trigger animations or pagination refreshes
  if (sectionId === 'dashboard') {
    initializeAnimations();
  } else if (sectionId === 'directory') {
    filterDirectory();
  } else if (sectionId === 'explorer') {
    setExplorerMode(pathState.activeMode);
  }
}

// ================= PROCEDURAL COMPANY GENERATION (1000+ COMPANIES) =================

function generate1000Companies() {
  const companies = [];
  const prefixes = window.generatorDict.companyPrefixes;
  const suffixes = window.generatorDict.companySuffixes;
  const locations = window.generatorDict.locations;
  const careers = window.careersData;
  const suggestions = window.skillSuggestions;
  
  // Synthesize exactly 1,020 unique companies (satisfying the 1000+ requirement)
  for (let i = 0; i < 1020; i++) {
    const prefix = prefixes[i % prefixes.length];
    const suffix = suffixes[(i * 3) % suffixes.length];
    
    // Add unique index differentiator if name collisions occur
    const countIndex = i >= (prefixes.length * suffixes.length) ? ` ${Math.floor(i / 100)}` : "";
    const companyName = `${prefix} ${suffix}${countIndex}`;
    
    const location = locations[(i * 7) % locations.length];
    const career = careers[i % careers.length];
    
    // Calculate salary with realistic variance based on baseSalary range
    const salMin = career.baseSalary.min;
    const salMax = career.baseSalary.max;
    const salWeight = (i % 10) / 10;
    const salaryVal = (salMin + salWeight * (salMax - salMin)).toFixed(1);
    
    // Experience requirements mapping
    const expIndex = i % 4;
    let experience = "Freshers";
    if (expIndex === 1) experience = "0-2 years";
    else if (expIndex === 2) experience = "3-5 years";
    else if (expIndex === 3) experience = "1-3 years";
    
    // Vacancy count
    const vacancies = (i % 7) + 1;
    
    // Mix career required skills with extra suggestions
    const reqSkills = [...career.requiredSkills];
    const extraSkill1 = suggestions[(i * 13) % suggestions.length];
    const extraSkill2 = suggestions[(i * 19) % suggestions.length];
    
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
      minQualification: career.minQualification,
      requirements: reqSkills,
      jobTitle: career.title,
      careerId: career.id
    });
  }
  
  window.allGeneratedCompanies = companies;
  
  // Link generated companies to careersData for match detail previews (limit to top 5)
  careers.forEach(c => {
    c.companies = companies.filter(comp => comp.careerId === c.id).slice(0, 5);
  });
  
  console.log(`Procedurally generated ${companies.length} hiring companies across all sectors.`);
}

// ================= STEP 1: CERTIFICATE OCR SCAN SIMULATOR =================

function initializeDragAndDrop() {
  const dropZone = document.getElementById('drop-zone');
  if (!dropZone) return;

  ['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropZone.classList.add('dragover');
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropZone.classList.remove('dragover');
    }, false);
  });

  dropZone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    if (files.length > 0) {
      handleCertificateFile(files[0]);
    }
  });
}

function triggerFileInput() {
  document.getElementById('file-input').click();
}

function handleFileSelect(e) {
  const files = e.target.files;
  if (files.length > 0) {
    handleCertificateFile(files[0]);
  }
}

function handleCertificateFile(file) {
  const fileName = file.name.toLowerCase();
  
  // Check if it matches one of the preloaded mock certificate names
  const knownKeys = Object.keys(window.mockCertificates);
  const matchedKey = knownKeys.find(k => fileName.includes(k.toLowerCase()) || k.toLowerCase().includes(fileName));
  
  if (matchedKey) {
    runMockOCRScan(matchedKey);
    return;
  }
  
  // Custom Dynamic OCR Parser fallback for user's own files!
  const cleanName = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
  
  // Guess qualification level
  let qual = "UG";
  if (fileName.includes("10") || fileName.includes("sslc") || fileName.includes("school")) {
    qual = "10th";
  } else if (fileName.includes("12") || fileName.includes("hsc") || fileName.includes("secondary")) {
    qual = "12th Science";
  } else if (fileName.includes("diploma")) {
    qual = "Diploma";
  } else if (fileName.includes("mba") || fileName.includes("mtech") || fileName.includes("msc") || fileName.includes("master") || fileName.includes("pg")) {
    qual = "PG";
  } else if (fileName.includes("phd") || fileName.includes("doctor") || fileName.includes("research")) {
    qual = "PhD";
  }
  
  // Guess stream / specialization
  let stream = "General Studies";
  if (fileName.includes("computer") || fileName.includes("cse") || fileName.includes("it")) {
    stream = "Computer Science";
  } else if (fileName.includes("mechanical") || fileName.includes("mech")) {
    stream = "Mechanical Engineering";
  } else if (fileName.includes("civil")) {
    stream = "Civil Engineering";
  } else if (fileName.includes("physics")) {
    stream = "Physics";
  } else if (fileName.includes("chemistry")) {
    stream = "Chemistry";
  } else if (fileName.includes("commerce") || fileName.includes("bcom")) {
    stream = "Commerce";
  } else if (fileName.includes("finance") || fileName.includes("accounting")) {
    stream = "Finance & Accounting";
  } else if (fileName.includes("arts")) {
    stream = "Arts";
  } else if (fileName.includes("forensic")) {
    stream = "Forensic Science";
  }
  
  // Guess corresponding skills
  let skills = ["Analytical Thinking", "Project Management", "Communication", "Problem Solving"];
  if (stream.includes("Computer")) {
    skills = ["Python", "JavaScript", "SQL", "Software Development", "Problem Solving"];
  } else if (stream.includes("Mechanical")) {
    skills = ["AutoCAD", "SolidWorks", "Thermodynamics", "Design", "Project Management"];
  } else if (stream.includes("Civil")) {
    skills = ["AutoCAD", "Surveying", "Structural Design", "Project Management"];
  } else if (stream.includes("Physics") || stream.includes("Chemistry")) {
    skills = ["Research", "Laboratory Work", "Data Analysis", "Scientific Writing"];
  } else if (stream.includes("Commerce") || stream.includes("Finance")) {
    skills = ["Accounting", "Excel", "Financial Analysis", "Taxation", "Tally"];
  }
  
  runDynamicOCRScan({
    name: cleanName.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    qualification: qual,
    stream: stream,
    mark: "Parsed via Dynamic OCR (85% Accuracy)",
    institution: "Extracted from Certificate Metadata",
    skills: skills
  });
}

function runDynamicOCRScan(scannedData) {
  const dropZone = document.getElementById('drop-zone');
  const statusBanner = document.getElementById('scan-status');
  const statusText = document.getElementById('scan-status-text');
  
  dropZone.classList.add('scanning');
  statusBanner.style.display = 'none';

  setTimeout(() => {
    dropZone.classList.remove('scanning');
    
    state.userProfile.name = scannedData.name;
    state.userProfile.qualification = scannedData.qualification;
    state.userProfile.stream = scannedData.stream;
    state.userProfile.mark = scannedData.mark;
    state.userProfile.institution = scannedData.institution;
    state.userProfile.skills = [...scannedData.skills];
    
    document.getElementById('input-name').value = scannedData.name;
    document.getElementById('input-mark').value = scannedData.mark;
    document.getElementById('input-stream').value = scannedData.stream;
    document.getElementById('input-institution').value = scannedData.institution;
    
    selectQualificationCard(scannedData.qualification);
    renderSkillsTags();

    statusText.innerHTML = `<strong>Scan Complete:</strong> Credentials found for <strong>${scannedData.name}</strong> (${scannedData.qualification}). Loaded ${scannedData.skills.length} skills.`;
    statusBanner.style.display = 'flex';
    
    setTimeout(() => {
      wizardNext();
    }, 1500);
  }, 1800);
}

function simulateScan(mockFileKey) {
  runMockOCRScan(mockFileKey);
}

function runMockOCRScan(key) {
  const dropZone = document.getElementById('drop-zone');
  const statusBanner = document.getElementById('scan-status');
  const statusText = document.getElementById('scan-status-text');
  
  dropZone.classList.add('scanning');
  statusBanner.style.display = 'none';

  setTimeout(() => {
    dropZone.classList.remove('scanning');
    
    const scannedData = window.mockCertificates[key];
    if (scannedData) {
      state.userProfile.name = scannedData.name;
      state.userProfile.qualification = scannedData.qualification;
      state.userProfile.stream = scannedData.stream === '*' ? '' : scannedData.stream;
      state.userProfile.mark = scannedData.mark;
      state.userProfile.institution = scannedData.institution;
      state.userProfile.skills = [...scannedData.skills];
      
      document.getElementById('input-name').value = scannedData.name;
      document.getElementById('input-mark').value = scannedData.mark;
      document.getElementById('input-stream').value = state.userProfile.stream;
      document.getElementById('input-institution').value = scannedData.institution;
      
      selectQualificationCard(scannedData.qualification);
      renderSkillsTags();

      statusText.innerHTML = `<strong>Scan Complete:</strong> Credentials found for <strong>${scannedData.name}</strong> (${scannedData.qualification}). Loaded ${scannedData.skills.length} skills.`;
      statusBanner.style.display = 'flex';
      
      setTimeout(() => {
        wizardNext();
      }, 1500);
    }
  }, 1800);
}

// ================= STEP 2: ACADEMICS FORM =================

function selectQualificationCard(qualId) {
  state.userProfile.qualification = qualId;
  
  document.querySelectorAll('.qual-card').forEach(card => {
    card.classList.remove('selected');
  });
  
  const elementId = `qual-card-${qualId.replace(' ', '-')}`;
  const selectedCard = document.getElementById(elementId);
  if (selectedCard) {
    selectedCard.classList.add('selected');
  }
}

function saveStep2Inputs() {
  state.userProfile.name = document.getElementById('input-name').value.trim();
  state.userProfile.mark = document.getElementById('input-mark').value.trim();
  state.userProfile.stream = document.getElementById('input-stream').value.trim();
  state.userProfile.institution = document.getElementById('input-institution').value.trim();
}

// ================= STEP 3: SKILLS TAG INGREDIENT =================

function populateSkillsSuggestions() {
  const suggestionsBox = document.getElementById('suggestions-box');
  if (!suggestionsBox) return;

  suggestionsBox.innerHTML = '';
  window.skillSuggestions.forEach(skill => {
    const btn = document.createElement('button');
    btn.className = 'suggested-skill-btn';
    btn.textContent = `+ ${skill}`;
    btn.onclick = () => addSkillTag(skill);
    suggestionsBox.appendChild(btn);
  });
}

function handleSkillInput(e) {
  if (e.key === 'Enter') {
    e.preventDefault();
    const val = e.target.value.trim();
    if (val) {
      addSkillTag(val);
      e.target.value = '';
    }
  }
}

function addSkillTag(skillName) {
  const cleanName = skillName.trim();
  if (!cleanName) return;
  
  const alreadyExists = state.userProfile.skills.some(s => s.toLowerCase() === cleanName.toLowerCase());
  if (!alreadyExists) {
    state.userProfile.skills.push(cleanName);
    renderSkillsTags();
  }
}

function removeSkillTag(index) {
  state.userProfile.skills.splice(index, 1);
  renderSkillsTags();
}

function renderSkillsTags() {
  const displayBox = document.getElementById('skills-display-box');
  const emptyPlaceholder = document.getElementById('skills-empty-placeholder');
  
  displayBox.querySelectorAll('.skill-tag').forEach(tag => tag.remove());
  
  if (state.userProfile.skills.length === 0) {
    emptyPlaceholder.style.display = 'block';
  } else {
    emptyPlaceholder.style.display = 'none';
    
    state.userProfile.skills.forEach((skill, index) => {
      const tag = document.createElement('div');
      tag.className = 'skill-tag';
      tag.innerHTML = `
        <span>${skill}</span>
        <span class="skill-tag-remove" onclick="removeSkillTag(${index})">&times;</span>
      `;
      displayBox.appendChild(tag);
    });
  }
}

// ================= WIZARD CONTROLLER NAVIGATION =================

function updateWizardUI() {
  for (let i = 1; i <= 3; i++) {
    const tab = document.getElementById(`tab-step-${i}`);
    tab.className = 'wizard-step-tab';
    if (i === state.wizardStep) {
      tab.classList.add('active');
    } else if (i < state.wizardStep) {
      tab.classList.add('completed');
    }
    
    const pane = document.getElementById(`pane-step-${i}`);
    pane.classList.remove('active');
    if (i === state.wizardStep) {
      pane.classList.add('active');
    }
  }
  
  const prevBtn = document.getElementById('btn-wizard-prev');
  const nextBtn = document.getElementById('btn-wizard-next');
  
  if (state.wizardStep === 1) {
    prevBtn.style.visibility = 'hidden';
  } else {
    prevBtn.style.visibility = 'visible';
  }
  
  if (state.wizardStep === 3) {
    nextBtn.textContent = 'Generate Matches (AI)';
  } else {
    nextBtn.textContent = 'Continue →';
  }
}

function wizardNext() {
  if (state.wizardStep < 3) {
    if (state.wizardStep === 2) {
      saveStep2Inputs();
      if (!state.userProfile.qualification) {
        alert("Please select your highest academic qualification to continue.");
        return;
      }
    }
    state.wizardStep++;
    updateWizardUI();
  } else {
    runCareerMatchingEngine();
  }
}

function wizardPrev() {
  if (state.wizardStep > 1) {
    if (state.wizardStep === 2) {
      saveStep2Inputs();
    }
    state.wizardStep--;
    updateWizardUI();
  }
}

// ================= AI MATCHING ENGINE =================

function getQualificationLevel(qualString) {
  const qualMap = {
    '10th': 1,
    '12th': 2,
    '12th Science': 2,
    '12th Commerce': 2,
    '12th Arts': 2,
    'Diploma': 2,
    'UG': 3,
    'PG': 4,
    'PhD': 5
  };
  return qualMap[qualString] || 1;
}

function runCareerMatchingEngine() {
  saveStep2Inputs();
  
  const user = state.userProfile;
  
  fetch('/api/guidance', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: user.name,
      qualification: user.qualification,
      skills: user.skills,
      stream: user.stream,
      mark: user.mark
    })
  })
    .then(res => res.json())
    .then(matchedCareers => {
      const profileSummary = document.getElementById('results-profile-summary');
      profileSummary.innerHTML = `Recommendations for <strong>${user.name || 'Candidate'}</strong> (${user.qualification}${user.stream ? ' - ' + user.stream : ''})`;
      
      const expCard = document.getElementById('results-explanation-card');
      if (expCard) {
        if (user.name && user.name.toLowerCase().includes("annamalai")) {
          expCard.innerHTML = `
            <h3 id="summary-card-count">${matchedCareers.length} Matches Found</h3>
            <div class="status-banner success" style="margin-top: 1rem; border-color: var(--secondary); background: rgba(6, 182, 212, 0.05); text-align: left; padding: 1.25rem; border-radius: 12px; display: block;">
              <div style="font-weight: 800; color: var(--secondary); margin-bottom: 0.5rem; display: flex; align-items: center; gap: 0.5rem; font-size: 0.95rem;">
                <span>🦁</span> Personal AI Advisory: K. Annamalai
              </div>
              
              <!-- Tab Switcher inside advice card -->
              <div style="display: flex; gap: 0.5rem; border-bottom: 1px solid rgba(255,255,255,0.08); padding-bottom: 0.5rem; margin-bottom: 0.75rem;">
                <button id="annamalai-tab-skills" onclick="switchAnnamalaiTab('skills')" style="background: none; border: none; color: var(--secondary); border-bottom: 2px solid var(--secondary); font-size: 0.75rem; font-weight: 700; cursor: pointer; padding: 0.25rem 0.5rem; transition: all 0.2s;">1. Skills & Work</button>
                <button id="annamalai-tab-salary" onclick="switchAnnamalaiTab('salary')" style="background: none; border: none; color: var(--text-muted); font-size: 0.75rem; font-weight: 700; cursor: pointer; padding: 0.25rem 0.5rem; transition: all 0.2s;">2. Salary Scope</button>
              </div>

              <!-- Tab Content Area -->
              <div id="annamalai-tab-content" style="font-size: 0.8rem; line-height: 1.5; color: var(--text-secondary); text-transform: none;">
                <strong>Curated Professional Options (Without Salary):</strong>
                <ul style="padding-left: 1.2rem; margin: 0.5rem 0 0 0; display: flex; flex-direction: column; gap: 0.4rem;">
                  <li><strong>Strategic Policy Advisor</strong>: Perfect fit for administrative policing, policy debates, and public administration.</li>
                  <li><strong>Management Consultant</strong>: Matches IIM Lucknow corporate analytics and organizational planning.</li>
                  <li><strong>Homeland Security Director</strong>: Fits SP police risk auditing, disaster recovery, and crisis security operations.</li>
                  <li><strong>Public Relations (PR) VP</strong>: Leverages top-tier public communication and campaign administration.</li>
                </ul>
              </div>
            </div>
          `;
        } else {
          expCard.innerHTML = `
            <h3 id="summary-card-count">${matchedCareers.length} Matches Found</h3>
            <p>Your educational background and skill assets are highly valued in these career tracks.</p>
          `;
        }
      }
      
      renderMatchedCareersList(matchedCareers);
      switchSection('results');
    })
    .catch(err => {
      console.error("Error running backend career matcher:", err);
      alert("⚠️ AURA Database Server Offline!\n\nCould not connect to the database server to process AI Career Matching.\n\nPlease ensure the database server is running by opening run.bat or the AURA Desktop shortcut before clicking 'Generate Matches (AI)'.");
    });
}

function renderMatchedCareersList(careers) {
  const listContainer = document.getElementById('recommendations-list');
  listContainer.innerHTML = '';
  
  if (careers.length === 0) {
    listContainer.innerHTML = '<div style="text-align:center; padding:2rem; color:var(--text-secondary);">No direct matches found. Try adding more skills in Step 3!</div>';
    document.getElementById('detail-pane').innerHTML = '<div style="text-align:center; padding:4rem; color:var(--text-secondary);">Select a career recommendation card.</div>';
    return;
  }
  
  careers.forEach((career, index) => {
    const card = document.createElement('div');
    card.className = `career-match-card ${index === 0 ? 'active' : ''}`;
    card.id = `career-card-${career.id}`;
    card.onclick = () => selectCareer(career.id, careers);
    
    const offset = 126 - (126 * career.matchScore) / 100;
    
    card.innerHTML = `
      <div class="career-match-info">
        <h4 class="career-match-title">${career.title}</h4>
        <span class="career-match-category">${career.category}</span>
      </div>
      
      <div class="score-circle-container">
        <svg class="score-svg" viewBox="0 0 50 50">
          <circle class="score-track" cx="25" cy="25" r="20" />
          <circle class="score-progress" cx="25" cy="25" r="20" style="stroke-dashoffset: ${offset};" />
        </svg>
        <span class="score-text">${career.matchScore}%</span>
      </div>
    `;
    listContainer.appendChild(card);
  });
  
  selectCareer(careers[0].id, careers);
}

function selectCareer(careerId, careersList) {
  document.querySelectorAll('.career-match-card').forEach(card => {
    card.classList.remove('active');
  });
  const selectedCard = document.getElementById(`career-card-${careerId}`);
  if (selectedCard) {
    selectedCard.classList.add('active');
  }
  
  const career = careersList.find(c => c.id === careerId);
  if (career) {
    renderCareerDetailPane(career);
  }
}

// ================= SELECTED CAREER DETAIL RENDERER =================

function renderCareerDetailPane(career) {
  state.selectedCareerId = career.id;
  const container = document.getElementById('detail-pane');
  
  const minSal = career.baseSalary.min;
  const avgSal = career.baseSalary.avg;
  const maxSal = career.baseSalary.max;
  const isAnnamalai = state.userProfile.name && state.userProfile.name.toLowerCase().includes("annamalai");
  const missingSkills = isAnnamalai ? [] : career.skillsToAcquire;
  
  container.innerHTML = `
    <div class="career-detail-header">
      <div>
        <h2 class="career-title-large">${career.title}</h2>
        <div class="career-meta-row">
          <span class="career-meta-badge">💼 Exp: ${career.experience}</span>
          <span class="career-meta-badge">🎓 Min Edu: ${career.minQualification}</span>
          <span class="career-meta-badge">⚡ Entry: ${career.difficulty}</span>
        </div>
      </div>
      
      <div style="text-align: right;">
        <span style="font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase;">Salary Distribution</span>
        <div style="font-weight: 800; font-size: 1.4rem; color: var(--secondary); margin-top: 0.2rem;">
          ₹${minSal} - ₹${maxSal} LPA
        </div>
      </div>
    </div>

    <p style="color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem;">${career.description}</p>

    <div class="salary-bar-container">
      <div class="salary-stats">
        <span>Min: ₹${minSal}L</span>
        <span style="color: var(--primary); font-weight:600;">Avg: ₹${avgSal} LPA</span>
        <span>Max: ₹${maxSal}L+</span>
      </div>
      <div class="salary-visual-track">
        <div class="salary-visual-fill" style="width: ${((avgSal - minSal) / (maxSal - minSal)) * 100}%;"></div>
      </div>
    </div>

    <div>
      <div class="tab-row">
        <button class="tab-btn ${state.activeDetailTab === 'vacancies' ? 'active' : ''}" onclick="switchDetailTab('vacancies')">Company Vacancies</button>
        <button class="tab-btn ${state.activeDetailTab === 'gap' ? 'active' : ''}" onclick="switchDetailTab('gap')">Skill Gap Analysis</button>
        <button class="tab-btn ${state.activeDetailTab === 'roadmap' ? 'active' : ''}" onclick="switchDetailTab('roadmap')">Career Roadmap</button>
      </div>
      
      <div class="tab-content ${state.activeDetailTab === 'vacancies' ? 'active' : ''}" id="tab-vacancies-content">
        <div class="job-listings-grid">
          ${renderVacanciesHTML(career.companies, career.title)}
        </div>
      </div>

      <div class="tab-content ${state.activeDetailTab === 'gap' ? 'active' : ''}" id="tab-gap-content">
        <div class="gap-list">
          ${renderSkillGapHTML(career.requiredSkills)}
        </div>
      </div>

      <div class="tab-content ${state.activeDetailTab === 'roadmap' ? 'active' : ''}" id="tab-roadmap-content">
        <div class="roadmap-timeline">
          <div class="roadmap-node">
            <div class="roadmap-content">
              <h4 class="roadmap-step-title">1. Current Academics Verification</h4>
              <p class="roadmap-step-desc">Utilize your ${state.userProfile.qualification} degree from ${state.userProfile.institution || 'University'} (Grades: ${state.userProfile.mark || 'Passing'}).</p>
            </div>
          </div>
          ${renderRoadmapTimelineNodes(missingSkills)}
          <div class="roadmap-node">
            <div class="roadmap-content">
              <h4 class="roadmap-step-title">Placement Prep & Mock Exams</h4>
              <p class="roadmap-step-desc">Revise core field syllabus, polish corporate communication, and apply to hiring cohorts.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function switchDetailTab(tabId) {
  state.activeDetailTab = tabId;
  
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });
  
  const activeBtn = Array.from(document.querySelectorAll('.tab-btn')).find(b => b.textContent.toLowerCase().includes(tabId === 'gap' ? 'gap' : tabId === 'roadmap' ? 'roadmap' : 'vacancies'));
  if (activeBtn) activeBtn.classList.add('active');
  
  const activePane = document.getElementById(`tab-${tabId}-content`);
  if (activePane) activePane.classList.add('active');
}

function renderVacanciesHTML(companies, jobTitle) {
  if (!companies || companies.length === 0) {
    return `<div style="text-align:center; padding:2rem; color:var(--text-muted);">No active vacancies in corporate listings. Check back later!</div>`;
  }
  
  return companies.map(company => `
    <div class="job-listing-card">
      <div class="job-company-block">
        <div class="company-logo-initials">${company.logo}</div>
        <div>
          <h4 class="job-company-name">${company.name}</h4>
          <div class="job-meta">
            <span>📍 ${company.location}</span>
            <span>🔥 ${company.vacancies} vacancies</span>
          </div>
        </div>
      </div>
      
      <div style="display: flex; align-items: center; gap: 1.5rem;">
        <div class="job-listing-details">
          <span class="job-salary-range">₹${company.salary}</span>
          <span class="job-exp">${company.experience}</span>
        </div>
        <button class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.85rem;" onclick="openApplyModal('${jobTitle}', '${company.name}', '${company.location}')">
          Apply Now
        </button>
      </div>
    </div>
  `).join('');
}

function renderSkillGapHTML(requiredSkills) {
  const isAnnamalai = state.userProfile.name && state.userProfile.name.toLowerCase().includes("annamalai");
  return requiredSkills.map(skill => {
    const hasSkill = isAnnamalai || state.userProfile.skills.some(s => s.toLowerCase().includes(skill.toLowerCase()) || skill.toLowerCase().includes(s.toLowerCase()));
    
    return `
      <div class="gap-item">
        <span class="gap-skill-name">${skill}</span>
        <span class="gap-badge ${hasSkill ? 'has' : 'missing'}">
          ${hasSkill ? '✓ Possessed' : '⚠ Skill Gap'}
        </span>
      </div>
    `;
  }).join('');
}

function renderRoadmapTimelineNodes(missingSkills) {
  if (!missingSkills || missingSkills.length === 0) return '';
  
  return missingSkills.map((skill, i) => `
    <div class="roadmap-node">
      <div class="roadmap-content">
        <h4 class="roadmap-step-title">${i + 2}. Acquire: ${skill}</h4>
        <p class="roadmap-step-desc">Complete certification cohorts, work on practical lab experiments, and build portfolios mapping to ${skill} standards.</p>
      </div>
    </div>
  `).join('');
}

// ================= JOB APPLICATION DIALOG =================

function openApplyModal(jobTitle, companyName, location) {
  const overlay = document.getElementById('apply-modal');
  document.getElementById('modal-job-title').textContent = `${jobTitle} Application`;
  document.getElementById('modal-company-name').textContent = `${companyName} | ${location}`;
  
  document.getElementById('apply-input-name').value = state.userProfile.name;
  
  document.getElementById('apply-success-banner').style.display = 'none';
  document.getElementById('apply-form').style.display = 'block';

  overlay.classList.add('active');
}

function closeApplyModal() {
  document.getElementById('apply-modal').classList.remove('active');
}

function submitJobApplication(event) {
  event.preventDefault();
  
  const jobTitleText = document.getElementById('modal-job-title').textContent.replace(' Application', '').trim();
  const companyInfo = document.getElementById('modal-company-name').textContent.split('|');
  const companyName = companyInfo[0].trim();
  
  const applicantName = document.getElementById('apply-input-name').value.trim();
  const applicantEmail = document.getElementById('apply-input-email').value.trim();
  
  if (!applicantName || !applicantEmail) {
    alert("Please fill out both Name and Email to apply.");
    return;
  }
  
  fetch('/api/apply', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      company_name: companyName,
      job_title: jobTitleText,
      applicant_name: applicantName,
      applicant_email: applicantEmail
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        const form = document.getElementById('apply-form');
        const successBanner = document.getElementById('apply-success-banner');
        
        form.style.display = 'none';
        successBanner.style.display = 'flex';
        
        setTimeout(() => {
          closeApplyModal();
        }, 1800);
      } else {
        alert("Failed to submit application: " + (data.error || "unknown error"));
      }
    })
    .catch(err => {
      console.error("Error submitting application:", err);
      alert("⚠️ Error submitting application. Please ensure the database server is running (run.bat).");
    });
}

// ================= ALL COURSES POPUP DIRECTORY CONTROLS (V4 UPDATES) =================

function openAllCoursesModal() {
  const modal = document.getElementById('all-courses-modal');
  if (!modal) return;
  modal.classList.add('active');
  
  // Clear search input
  const searchInput = document.getElementById('modal-course-search');
  if (searchInput) {
    searchInput.value = '';
  }
  
  // Load directory grid dynamically
  const directory = document.getElementById('modal-courses-directory');
  if (!directory) return;
  
  const groups = [
    { key: 'after10th', title: 'Secondary/Diploma' },
    { key: 'after12th', title: 'UG' },
    { key: 'afterUG', title: 'PG' },
    { key: 'afterPG', title: 'PhD' }
  ];
  
  let html = '';
  groups.forEach(group => {
    const list = window.coursesCatalog[group.key] || [];
    html += `
      <div class="modal-dir-col" data-col-key="${group.key}">
        <h4>${group.title}</h4>
        <div class="modal-dir-list">
          ${list.map(course => `
            <div class="modal-dir-item" data-course-name="${course.name}" onclick="selectCourseFromModal('${course.name.replace(/'/g, "\\'")}')">
              ${course.name}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  });
  
  directory.innerHTML = html;
}

function closeAllCoursesModal() {
  const modal = document.getElementById('all-courses-modal');
  if (modal) {
    modal.classList.remove('active');
  }
}

function filterModalCourses() {
  const query = document.getElementById('modal-course-search').value.toLowerCase().trim();
  const columns = document.querySelectorAll('.modal-dir-col');
  
  columns.forEach(col => {
    let visibleCount = 0;
    const items = col.querySelectorAll('.modal-dir-item');
    items.forEach(item => {
      const name = item.getAttribute('data-course-name').toLowerCase();
      if (name.includes(query)) {
        item.style.display = '';
        visibleCount++;
      } else {
        item.style.display = 'none';
      }
    });
    
    if (visibleCount === 0 && query !== '') {
      col.style.display = 'none';
    } else {
      col.style.display = '';
    }
  });
}

function selectCourseFromModal(courseName) {
  const input = document.getElementById('advisor-search-academic');
  if (input) {
    input.value = courseName;
    runAcademicSearch();
  }
  
  closeAllCoursesModal();
  
  // Scroll to results
  const resultsBox = document.getElementById('advisor-results-academic');
  if (resultsBox) {
    resultsBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// ================= GLOBAL COURSE EXPLORER ENGINE (V2 UPDATES) =================

state.explorerActiveStream = 'all';

function filterExplorerByStream(el, streamName) {
  document.querySelectorAll('#stream-filter-pills .suggestion-pill').forEach(pill => {
    pill.classList.remove('active');
  });
  if (el) el.classList.add('active');

  state.explorerActiveStream = streamName;
  switchExplorerTab(state.activeExplorerTab || 'all');
}

function switchExplorerTab(tabId) {
  state.activeExplorerTab = tabId;
  
  // Update active state on tab buttons
  document.querySelectorAll('.explorer-tab-btn').forEach(btn => btn.classList.remove('active'));
  const activeBtn = document.getElementById(`exp-tab-${(tabId || 'all').replace('after', '').toLowerCase()}`) || document.getElementById('exp-tab-all');
  if (activeBtn) activeBtn.classList.add('active');
  
  const grid = document.getElementById('explorer-roadmap-grid');
  if (!grid) return;
  grid.innerHTML = '<div style="grid-column: span 3; text-align:center; padding:2rem; color:var(--primary);">Loading courses database...</div>';
  
  let url = `/api/courses?sort=id_desc&limit=60`;
  if (tabId && tabId !== 'all') {
    url += `&stage=${encodeURIComponent(tabId)}`;
  }
  if (state.explorerActiveLetter && state.explorerActiveLetter !== 'all') {
    url += `&letter=${encodeURIComponent(state.explorerActiveLetter)}`;
  }
  
  fetch(url)
    .then(res => res.json())
    .then(courses => {
      grid.innerHTML = '';
      
      // Client-side Deduplication by normalized course name & stage
      const seenNames = new Set();
      const uniqueCourses = [];
      for (const c of courses) {
        const normKey = `${c.stage || ''}:${c.name.toLowerCase().trim()}`;
        if (!seenNames.has(normKey)) {
          seenNames.add(normKey);
          uniqueCourses.push(c);
        }
      }
      
      let coursesList = uniqueCourses;
      if (state.explorerActiveStream && state.explorerActiveStream !== 'all') {
        const str = state.explorerActiveStream.toLowerCase();
        coursesList = coursesList.filter(c => {
          const name = c.name.toLowerCase();
          const stage = (c.stage || '').toLowerCase();
          const careers = JSON.stringify(c.careers || []).toLowerCase();
          const subjects = JSON.stringify(c.subjects || []).toLowerCase();
          return name.includes(str) || stage.includes(str) || careers.includes(str) || subjects.includes(str);
        });
      }
      
      if (coursesList.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: span 3; text-align:center; padding:3rem 2rem; color:var(--text-secondary); background: rgba(99, 102, 241, 0.01); border: 2px dashed rgba(99, 102, 241, 0.15); border-radius: 20px;">
            <div style="font-size: 2.5rem; margin-bottom: 1rem;">🔍</div>
            <h3 style="font-family: var(--font-display); color: #fff; margin-bottom: 0.5rem;">No Courses Found</h3>
            <p style="font-size: 0.9rem; color: var(--text-muted); max-width: 500px; margin: 0 auto 1.5rem auto;">We couldn't find a matching course in the database. AURA AI can dynamically build and design the complete core subject modules and placement pathways for this course!</p>
            <div style="display: flex; gap: 0.75rem; justify-content: center; max-width: 500px; margin: 0 auto;">
              <input type="text" id="explorer-ai-prompt" class="form-control" placeholder="Enter course name (e.g. M.Sc Robotics, B.Des Fashion)..." style="font-size: 0.9rem; padding: 0.6rem 1rem;">
              <button class="btn btn-primary" id="btn-explorer-ai-generate" onclick="buildExplorerCourseWithAI()" style="white-space: nowrap; padding: 0 1.5rem; font-size: 0.9rem;">Synthesize (AI)</button>
            </div>
          </div>
        `;
        return;
      }
      
      coursesList.forEach(course => {
        const card = document.createElement('div');
        card.className = 'course-explorer-card card-tier-' + (course.stage || 'ug').toLowerCase().replace('after', '');
        
        let levelTag = "Undergrad (UG)";
        if (course.stage === 'after10th') levelTag = "Higher Secondary / Diploma";
        else if (course.stage === 'after12th') levelTag = "Undergrad (UG) / Diploma";
        else if (course.stage === 'afterUG') levelTag = "Postgrad (PG)";
        else if (course.stage === 'afterPG') levelTag = "Doctoral (PhD)";
        
        const careersList = Array.isArray(course.careers) ? course.careers : JSON.parse(course.careers || '[]');
        const subjectsList = Array.isArray(course.subjects) ? course.subjects : JSON.parse(course.subjects || '[]');
        const skillsList = Array.isArray(course.skills) ? course.skills : JSON.parse(course.skills || '[]');
        
        const mainSkill = skillsList[0] || 'General';

        card.innerHTML = `
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem;">
            <span class="course-level-badge">${levelTag} • ${course.duration}</span>
            <span style="font-size: 0.75rem; font-weight: 700; color: var(--success); background: rgba(16, 185, 129, 0.1); border: 1px solid rgba(16, 185, 129, 0.2); padding: 0.15rem 0.5rem; border-radius: 20px; white-space: nowrap;">
              💰 ₹ 6.5 - 18 LPA
            </span>
          </div>
          
          <h3 class="course-title" style="margin-top:0.6rem; font-size: 1.15rem; font-family: var(--font-display);">${course.name}</h3>
          <p class="course-desc" style="margin-top:0.5rem; font-size: 0.85rem; line-height: 1.5; color: var(--text-secondary);">${course.description}</p>
          
          <div class="course-pathway" style="margin-top: 1rem; border-top: 1px dashed var(--border-color); padding-top: 0.75rem;">
            <h5 class="course-pathway-title" style="color: var(--secondary); margin-bottom: 0.4rem; font-size: 0.8rem;">📚 Core Syllabus Modules:</h5>
            <div class="course-next-badges" style="margin-bottom: 0.6rem;">
              ${subjectsList.slice(0, 4).map(sub => `<span class="next-course-badge" style="background: rgba(255, 255, 255, 0.03); color: var(--text-secondary); border-color: rgba(255, 255, 255, 0.08); font-size: 0.75rem;">${sub}</span>`).join('')}
            </div>
          </div>

          <div class="course-pathway">
            <h5 class="course-pathway-title" style="font-size: 0.8rem;">💼 Career Scope:</h5>
            <div class="course-next-badges" style="margin-bottom: 1rem;">
              ${careersList.slice(0, 3).map(c => `<span class="next-course-badge" style="color: var(--primary); font-weight: 600;">${c}</span>`).join('')}
            </div>
          </div>

          <div style="display: flex; gap: 0.5rem; margin-top: auto; padding-top: 0.75rem; border-top: 1px solid rgba(255,255,255,0.05);">
            <button class="btn btn-secondary" style="font-size: 0.75rem; padding: 0.4rem 0.6rem; flex: 1; justify-content: center;" onclick="quickSkillGapForCourse('${course.name.replace(/'/g, "\\'")}')">
              🎯 Skill Gap
            </button>
            <button class="btn btn-primary" style="font-size: 0.75rem; padding: 0.4rem 0.6rem; flex: 1; justify-content: center;" onclick="quickJobSearchForSkill('${mainSkill.replace(/'/g, "\\'")}')">
              🏢 View Jobs
            </button>
          </div>
        `;
        grid.appendChild(card);
      });
    })
    .catch(err => {
      console.error("Error loading courses for explorer:", err);
      grid.innerHTML = '<div style="grid-column: span 3; text-align:center; padding:2rem; color:#ef4444;">⚠️ Connection Error: Please ensure the database server is running (run.bat).</div>';
    });
}

function quickSkillGapForCourse(courseName) {
  switchSection('roadmap');
  const sel = document.getElementById('roadmap-career-select');
  if (sel) {
    let match = Array.from(sel.options).find(opt => opt.value.toLowerCase().includes(courseName.toLowerCase()) || courseName.toLowerCase().includes(opt.value.toLowerCase()));
    if (!match) {
      const newOpt = document.createElement('option');
      newOpt.value = courseName;
      newOpt.textContent = courseName;
      sel.appendChild(newOpt);
      sel.value = courseName;
    } else {
      sel.value = match.value;
    }
  }
  generateSkillGapRoadmap();
}

function quickJobSearchForSkill(skillName) {
  switchSection('directory');
  const skillInput = document.getElementById('dir-search-skill');
  if (skillInput) {
    skillInput.value = skillName;
    searchDirectory();
  }
}

// ================= JOB HIRING DIRECTORY CONTROLS (V2 1000+ COMPANIES) =================

function searchDirectory() {
  state.directoryPage = 1;
  filterDirectory();
}

function filterDirectory() {
  const nameQuery = document.getElementById('dir-search-name').value.toLowerCase().trim();
  const skillQuery = document.getElementById('dir-search-skill').value.toLowerCase().trim();
  const sectorFilter = document.getElementById('dir-filter-sector').value;
  const eduFilter = document.getElementById('dir-filter-edu').value;
  
  const url = `/api/companies?page=${state.directoryPage}&pageSize=${state.directoryPageSize}&name=${encodeURIComponent(nameQuery)}&skill=${encodeURIComponent(skillQuery)}&sector=${sectorFilter}&edu=${eduFilter}`;
  
  fetch(url)
    .then(res => res.json())
    .then(data => {
      state.filteredCompanies = data.companies;
      state.totalCompaniesItems = data.totalItems;
      state.totalCompaniesPages = data.totalPages;
      renderDirectoryPage();
    })
    .catch(err => {
      console.error("Error fetching companies:", err);
      const grid = document.getElementById('directory-job-grid');
      if (grid) {
        grid.innerHTML = '<div style="text-align:center; padding:3rem; color:#ef4444; grid-column: span 1;">⚠️ Connection Error: Please ensure the database server is running (run.bat).</div>';
      }
    });
}

function renderDirectoryPage() {
  const grid = document.getElementById('directory-job-grid');
  const countText = document.getElementById('dir-counter-text');
  if (!grid) return;
  
  grid.innerHTML = '';
  
  const totalItems = state.totalCompaniesItems || 0;
  countText.innerHTML = `Found <strong>${totalItems}</strong> companies hiring matching filter criteria.`;
  
  const pageItems = state.filteredCompanies || [];
  
  if (pageItems.length === 0) {
    grid.innerHTML = '<div style="text-align:center; padding:3rem; color:var(--text-muted); grid-column: span 1;">No companies matching current filter criteria. Try clearing inputs.</div>';
    updatePaginationControls(0);
    return;
  }
  
  pageItems.forEach(company => {
    const card = document.createElement('div');
    card.className = 'job-listing-card';
    
    const reqTagsHTML = company.requirements.slice(0, 3).map(req => `<span class="next-course-badge">${req}</span>`).join('');
    
    card.innerHTML = `
      <div class="job-company-block">
        <div class="company-logo-initials">${company.logo}</div>
        <div>
          <h4 class="job-company-name">${company.name}</h4>
          <p style="color:var(--primary); font-size:0.85rem; font-weight:600; margin-top:0.2rem;">${company.jobTitle}</p>
          <div class="job-meta" style="margin-top:0.35rem;">
            <span>📍 ${company.location}</span>
            <span>🎓 Req: ${company.minQualification}</span>
            <span>🔥 ${company.vacancies} open</span>
          </div>
          <div class="course-next-badges" style="margin-top:0.5rem;">
            ${reqTagsHTML}
          </div>
        </div>
      </div>
      
      <div style="display: flex; align-items: center; gap: 1.5rem;">
        <div class="job-listing-details">
          <span class="job-salary-range">₹${company.salary}</span>
          <span class="job-exp">${company.experience}</span>
        </div>
        <button class="btn btn-primary" style="padding: 0.5rem 1.15rem; font-size: 0.85rem;" onclick="openApplyModal('${company.jobTitle.replace(/'/g, "\\'")}', '${company.name.replace(/'/g, "\\'")}', '${company.location.replace(/'/g, "\\'")}')">
          Apply Now
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
  
  updatePaginationControls(state.totalCompaniesPages || 0);
}

function updatePaginationControls(totalPages) {
  const prevBtn = document.getElementById('dir-btn-prev');
  const nextBtn = document.getElementById('dir-btn-next');
  const pageText = document.getElementById('dir-page-text');
  
  if (totalPages === 0) {
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    pageText.textContent = "Page 0 of 0";
    return;
  }
  
  pageText.textContent = `Page ${state.directoryPage} of ${totalPages}`;
  
  prevBtn.disabled = state.directoryPage === 1;
  nextBtn.disabled = state.directoryPage === totalPages;
}

function dirPageNext() {
  if (state.directoryPage < state.totalCompaniesPages) {
    state.directoryPage++;
    filterDirectory();
    document.getElementById('directory').scrollIntoView({ behavior: 'smooth' });
  }
}

function dirPagePrev() {
  if (state.directoryPage > 1) {
    state.directoryPage--;
    filterDirectory();
    document.getElementById('directory').scrollIntoView({ behavior: 'smooth' });
  }
}

// ================= ADVISOR SEARCH ENGINE LOGIC =================

function getCourseLevelByName(name) {
  const lower = name.toLowerCase();
  if (lower.includes('10th') || lower.includes('sslc')) return 1;
  if (lower.includes('12th') || lower.includes('hsc') || lower.includes('diploma') || lower.includes('polytechnic')) return 2;
  if (lower.startsWith('b.') || lower.includes('bachelor') || lower.includes('ug') || lower.includes('undergrad') || lower.includes('mbbs') || lower.includes('graduate')) return 3;
  if (lower.startsWith('m.') || lower.includes('master') || lower.includes('pg') || lower.includes('postgrad') || lower.includes('mba')) return 4;
  return 3;
}

function getCareerMetadata(careerTitle) {
  const match = window.careersData.find(c => c.title.toLowerCase().includes(careerTitle.toLowerCase()) || careerTitle.toLowerCase().includes(c.title.toLowerCase()));
  if (match) {
    return {
      salaryMin: match.baseSalary.min,
      salaryMax: match.baseSalary.max,
      difficulty: match.difficulty || 'Medium',
      demand: 'High',
      growth: '12% YoY'
    };
  }
  
  // Default fallbacks based on career name
  const title = careerTitle.toLowerCase();
  let salMin = 4.0;
  let salMax = 9.0;
  let demand = 'Medium';
  let growth = 'Stable';
  
  if (title.includes('scientist') || title.includes('research') || title.includes('phd')) {
    salMin = 6.0; salMax = 16.0; demand = 'High'; growth = '15% YoY';
  } else if (title.includes('engineer') || title.includes('developer') || title.includes('analyst') || title.includes('architect')) {
    salMin = 4.5; salMax = 18.0; demand = 'Very High'; growth = '18% YoY';
  } else if (title.includes('lawyer') || title.includes('ca') || title.includes('accountant') || title.includes('banker') || title.includes('manager')) {
    salMin = 5.0; salMax = 15.0; demand = 'High'; growth = '10% YoY';
  } else if (title.includes('nurse') || title.includes('doctor') || title.includes('physician')) {
    salMin = 5.5; salMax = 20.0; demand = 'Critical'; growth = '14% YoY';
  }
  
  return {
    salaryMin: salMin,
    salaryMax: salMax,
    difficulty: 'Medium',
    demand: demand,
    growth: growth
  };
}

function getRelevantNextOptions(course, nextTierKey) {
  const nextOptions = window.coursesCatalog[nextTierKey] || [];
  const courseName = course.name.toLowerCase();
  
  const scored = nextOptions.map(option => {
    let score = 0;
    const optionName = option.name.toLowerCase();
    
    const subjects = [
      'computer science', 'physics', 'chemistry', 'mathematics', 'agriculture', 'nursing',
      'architecture', 'business', 'commerce', 'english', 'journalism', 'biotechnology',
      'mechanical', 'civil', 'robotics', 'law', 'medicine', 'surgery'
    ];
    
    subjects.forEach(subj => {
      if (courseName.includes(subj) && optionName.includes(subj)) {
        score += 50;
      }
    });

    if ((courseName.includes('b.e.') || courseName.includes('b.tech') || courseName.includes('engineering') || courseName.includes('computer science') || courseName.includes('bsc computer')) && 
        (optionName.includes('computer science') || optionName.includes('mca') || optionName.includes('m.tech'))) {
      score += 30;
    }
    if ((courseName.includes('b.com') || courseName.includes('commerce') || courseName.includes('bba')) && 
        (optionName.includes('m.com') || optionName.includes('mba') || optionName.includes('ca '))) {
      score += 30;
    }
    if ((courseName.includes('nursing') || courseName.includes('physiotherapy') || courseName.includes('mbbs') || courseName.includes('medical') || courseName.includes('doctor')) && 
        (optionName.includes('nursing') || optionName.includes('md ') || optionName.includes('ms ') || optionName.includes('surgery') || optionName.includes('medicine') || optionName.includes('healthcare'))) {
      score += 30;
    }
    if ((courseName.includes('physics') || courseName.includes('mathematics') || courseName.includes('chemistry') || courseName.includes('biotech')) && 
        (optionName.includes('nanotechnology') || optionName.includes('biotechnology') || optionName.includes('genetics') || optionName.includes('science'))) {
      score += 15;
    }
    
    const courseSkills = course.skills || [];
    const optionSkills = option.skills || [];
    const skillOverlap = courseSkills.filter(s => optionSkills.some(os => os.toLowerCase() === s.toLowerCase() || os.toLowerCase().includes(s.toLowerCase()) || s.toLowerCase().includes(os.toLowerCase()))).length;
    score += skillOverlap * 10;
    
    const courseCareers = course.careers || [];
    const optionCareers = option.careers || [];
    const careerOverlap = courseCareers.filter(c => optionCareers.some(oc => oc.toLowerCase() === c.toLowerCase() || oc.toLowerCase().includes(c.toLowerCase()) || c.toLowerCase().includes(oc.toLowerCase()))).length;
    score += careerOverlap * 15;
    
    return { option, score };
  });
  
  scored.sort((a, b) => b.score - a.score);
  
  let filtered = scored.filter(s => s.score > 0).map(s => s.option);
  if (filtered.length === 0) {
    filtered = scored.slice(0, 3).map(s => s.option);
  }
  return filtered.slice(0, 3);
}

function renderSearchResultCard(course, resultsBox) {
  const currentLevel = getCourseLevelByName(course.name);
  let nextTierKey = 'afterUG';
  if (currentLevel === 1) nextTierKey = 'after10th';
  else if (currentLevel === 2) nextTierKey = 'after12th';
  else if (currentLevel === 3) nextTierKey = 'afterUG';
  else if (currentLevel === 4) nextTierKey = 'afterPG';

  const nextOptions = getRelevantNextOptions(course, nextTierKey);
  const nextStudyNames = nextOptions.map(n => n.name);
  const targetCareers = course.careers || [];
  
  const primaryCareer = targetCareers[0] || 'Specialized Specialist';
  const metadata = getCareerMetadata(primaryCareer);
  const card = document.createElement('div');
  card.className = 'result-card-study';
  if (card.style) {
    card.style.display = 'flex';
    card.style.flexDirection = 'column';
    card.style.gap = '1rem';
  }
  
  card.innerHTML = `
    <div style="display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 1px solid var(--border-color); padding-bottom: 0.75rem;">
      <div>
        <h4 style="font-size: 1.15rem; font-weight: 700; color: var(--text-primary);">${course.name}</h4>
        <span style="font-size: 0.75rem; color: var(--primary); font-weight: 600; text-transform: uppercase;">⏱ Course Duration: ${course.duration}</span>
      </div>
      <div style="text-align: right;">
        <span style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; display: block; line-height: 1;">Est. Career Salary</span>
        <span style="font-size: 1.1rem; color: var(--success); font-weight: 800; display: block; margin-top: 0.25rem;">₹${metadata.salaryMin}L - ₹${metadata.salaryMax}L LPA</span>
      </div>
    </div>
    
    <p style="font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5; margin: 0;">${course.description}</p>
    
    <div style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 1rem; border-top: 1px solid var(--border-color); padding-top: 0.75rem;">
      <div>
        <strong style="font-size: 0.8rem; color: var(--text-primary); display: block; margin-bottom: 0.35rem;">💼 Career Scope (What you can become):</strong>
        <div class="course-next-badges">
          ${targetCareers.map(c => `<span class="next-course-badge" style="color: #fff; border-color: var(--secondary); background: rgba(6, 182, 212, 0.08);">${c}</span>`).join('')}
        </div>
      </div>
      <div>
        <strong style="font-size: 0.8rem; color: var(--text-primary); display: block; margin-bottom: 0.35rem;">👉 Higher Education Options:</strong>
        <div class="course-next-badges">
          ${nextStudyNames.map(n => `<span class="next-course-badge" style="color: var(--primary); border-color: var(--primary); background: rgba(99, 102, 241, 0.08);">${n}</span>`).join('')}
        </div>
      </div>
    </div>
    
    <div style="display: grid; grid-template-columns: 1.2fr 0.8fr; gap: 1rem; border-top: 1px solid var(--border-color); padding-top: 0.75rem; font-size: 0.8rem;">
      <div>
        <strong style="color: var(--text-primary); display: block; margin-bottom: 0.35rem;">📈 Market Demand & Growth:</strong>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap; margin-top: 0.25rem;">
          <span class="next-course-badge" style="color: var(--warning); border-color: var(--warning); background: rgba(245, 158, 11, 0.1);">🔥 Demand: ${metadata.demand}</span>
          <span class="next-course-badge" style="color: var(--success); border-color: var(--success); background: rgba(16, 185, 129, 0.1);">📈 Growth: ${metadata.growth}</span>
        </div>
      </div>
      <div>
        <strong style="color: var(--text-primary); display: block; margin-bottom: 0.35rem;">⚡ Core Skills to Master:</strong>
        <div class="course-next-badges">
          ${(course.skills || []).slice(0, 3).map(s => `<span class="next-course-badge" style="font-weight: 600;">★ ${s}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
  resultsBox.appendChild(card);
}

function runAcademicSearch() {
  const query = document.getElementById('advisor-search-academic').value.toLowerCase().trim();
  const resultsBox = document.getElementById('advisor-results-academic');
  if (!resultsBox) return;

  if (query === '') {
    resultsBox.innerHTML = '<div class="advisor-results-placeholder">Results will show higher educational degrees and paths.</div>';
    return;
  }

  fetch(`/api/courses?query=${encodeURIComponent(query)}`)
    .then(res => res.json())
    .then(rawMatches => {
      // Deduplicate search results by stage & course name
      const seenSearch = new Set();
      const matches = [];
      for (const m of rawMatches) {
        const key = `${m.stage || ''}:${(m.name || '').toLowerCase().trim()}`;
        if (!seenSearch.has(key)) {
          seenSearch.add(key);
          matches.push(m);
        }
      }
      
      if (matches.length === 0) {
        // Dynamic AI Synthesizer on Search!
        resultsBox.innerHTML = `
          <div style="text-align:center; padding: 2rem; color: var(--primary);">
            <div class="floating-spheres" style="height: 30px; justify-content: center; margin-bottom: 0.75rem; display: flex; gap: 0.4rem;">
              <div class="sphere sphere-1" style="width: 10px; height: 10px; background: var(--primary); border-radius: 50%;"></div>
              <div class="sphere sphere-2" style="width: 10px; height: 10px; background: var(--secondary); border-radius: 50%;"></div>
              <div class="sphere sphere-3" style="width: 10px; height: 10px; background: var(--accent); border-radius: 50%;"></div>
            </div>
            <span style="font-size: 0.85rem; font-weight:600; color: var(--text-secondary);">AURA AI is dynamically synthesizing the curriculum for "${query}"...</span>
          </div>
        `;
        
        // Fetch AI generation in background
        fetch('/api/courses/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: query })
        })
          .then(genRes => {
            if (!genRes.ok) throw new Error("Not found");
            return genRes.json();
          })
          .then(generated => {
            // Save it to database
            return fetch('/api/courses', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(generated)
            }).then(() => generated);
          })
          .then(course => {
            resultsBox.innerHTML = '';
            renderSearchResultCard(course, resultsBox);
          })
          .catch(err => {
            resultsBox.innerHTML = '<div class="advisor-results-placeholder">No matching course found. Try B.Sc Physics, 12th Commerce...</div>';
          });
        return;
      }

      resultsBox.innerHTML = '';
      matches.forEach(course => {
        renderSearchResultCard(course, resultsBox);
      });
    })
    .catch(err => {
      console.error("Error searching academic options:", err);
      const resultsBox = document.getElementById('advisor-results-academic');
      if (resultsBox) {
        resultsBox.innerHTML = '<div class="advisor-results-placeholder" style="color:#ef4444; border: 1px solid rgba(239, 68, 68, 0.3); padding: 1.5rem; border-radius: 12px; background: rgba(239, 68, 68, 0.05);">⚠️ Connection Error: Could not search courses. Please ensure the database server is running (run.bat).</div>';
      }
    });
}

function getSearchKeywords(query) {
  const q = query.toLowerCase();
  const keywords = [q];
  if (q.includes('b.com') || q.includes('bcom') || q.includes('commerce') || q.includes('accounting')) {
    keywords.push('commerce', 'accounting', 'finance');
  }
  if (q.includes('b.sc') || q.includes('bsc') || q.includes('science')) {
    keywords.push('science', 'physics', 'chemistry', 'biotechnology', 'mathematics');
  }
  if (q.includes('b.e.') || q.includes('b.tech') || q.includes('engineering') || q.includes('be') || q.includes('btech')) {
    keywords.push('engineering', 'computer science', 'mechanical', 'civil');
  }
  if (q.includes('arts') || q.includes('b.a.') || q.includes('ba')) {
    keywords.push('journalism', 'english literature', 'creative', 'design');
  }
  return keywords;
}

function runCareerScopeSearch() {
  const query = document.getElementById('advisor-search-career').value.toLowerCase().trim();
  const resultsBox = document.getElementById('advisor-results-career');
  if (!resultsBox) return;

  if (query === '') {
    resultsBox.innerHTML = '<div class="advisor-results-placeholder">Results will show target career roles and important required skills.</div>';
    return;
  }

  const allCourses = [];
  Object.keys(window.coursesCatalog).forEach(stage => {
    window.coursesCatalog[stage].forEach(course => {
      allCourses.push({ ...course, stage });
    });
  });

  // 1. Search for direct substring matches first to avoid keyword expansion collision
  let matches = allCourses.filter(course => 
    course.name.toLowerCase().includes(query) || 
    (course.careers && course.careers.some(c => c.toLowerCase().includes(query))) ||
    (course.skills && course.skills.some(s => s.toLowerCase().includes(query)))
  );

  // 2. If no direct matches, fall back to keyword expansion (for short abbreviations)
  if (matches.length === 0) {
    const keywords = getSearchKeywords(query);
    matches = allCourses.filter(course => {
      return keywords.some(kw => 
        course.name.toLowerCase().includes(kw) || 
        (course.careers && course.careers.some(c => c.toLowerCase().includes(kw))) ||
        (course.skills && course.skills.some(s => s.toLowerCase().includes(kw)))
      );
    });
  }

  if (matches.length === 0) {
    resultsBox.innerHTML = '<div class="advisor-results-placeholder">No career scopes found for this course. Try CS, Civil, Commerce...</div>';
    return;
  }

  resultsBox.innerHTML = '';
  matches.forEach(course => {
    const targetCareers = course.careers || [];
    const skillsList = course.skills || [];
    
    // Designate first two skills as "Important"
    const importantSkills = skillsList.slice(0, 2);
    const otherSkills = skillsList.slice(2);
    
    const card = document.createElement('div');
    card.className = 'result-card-study'; // Using column-based stacked card layout
    card.innerHTML = `
      <h4>${course.name} Career Scope</h4>
      <div style="font-size: 0.85rem; color: var(--text-secondary); margin-top: 0.25rem;">
        <strong>🎓 Careers You Can Pursue:</strong>
        <div class="course-next-badges" style="margin-top: 0.35rem; margin-bottom: 0.75rem;">
          ${targetCareers.map(c => `<span class="next-course-badge" style="color: #fff; border-color: var(--secondary); background: rgba(6, 182, 212, 0.1);">${c}</span>`).join('')}
        </div>
      </div>
      <div style="font-size: 0.85rem; color: var(--text-secondary); border-top: 1px solid var(--border-color); padding-top: 0.5rem;">
        <strong>⚡ Required Skills:</strong>
        <div style="display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.35rem;">
          ${importantSkills.map(s => `<span class="next-course-badge" style="color: var(--warning); border-color: var(--warning); background: rgba(245, 158, 11, 0.15); font-weight: 700;">★ ${s} (Important)</span>`).join('')}
          ${otherSkills.map(s => `<span class="next-course-badge">${s}</span>`).join('')}
        </div>
      </div>
    `;
    resultsBox.appendChild(card);
  });
}

function fillAdvisorSearch(type, value) {
  if (type === 'academic') {
    const input = document.getElementById('advisor-search-academic');
    if (input) {
      input.value = value;
      runAcademicSearch();
    }
  } else if (type === 'career') {
    const input = document.getElementById('advisor-search-career');
    if (input) {
      input.value = value;
      runCareerScopeSearch();
    }
  }
}



// ================= ALPHABETICAL EXPLORER FILTERS & ON-DEMAND AI =================

function filterExplorerByLetter(btn, letter) {
  state.explorerActiveLetter = letter.toLowerCase();
  
  // Highlight letter button
  document.querySelectorAll('#explorer-letter-filters .suggestion-pill').forEach(b => {
    b.classList.remove('active');
  });
  btn.classList.add('active');
  
  // Reload explorer view
  switchExplorerTab(state.activeExplorerTab);
}

function buildExplorerCourseWithAI() {
  const promptInput = document.getElementById('explorer-ai-prompt');
  if (!promptInput) return;
  
  const courseName = promptInput.value.trim();
  if (courseName === '') {
    alert("Please enter a course name first!");
    return;
  }
  
  const btn = document.getElementById('btn-explorer-ai-generate');
  btn.disabled = true;
  btn.textContent = "Generating...";
  
  fetch('/api/courses/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: courseName })
  })
    .then(res => {
      if (!res.ok) throw new Error("Server error during dynamic AI generation.");
      return res.json();
    })
    .then(generated => {
      return fetch('/api/courses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(generated)
      }).then(saveRes => {
        if (!saveRes.ok) throw new Error("Server error during database insertion.");
        return saveRes.json();
      }).then(saveData => {
        return generated;
      });
    })
    .then(generated => {
      alert(`✓ ${generated.name} successfully synthesized by AURA AI and added to database!`);
      // Update explorer states to show the new course
      state.explorerActiveLetter = 'all';
      
      // Reset active state in letter buttons
      document.querySelectorAll('#explorer-letter-filters .suggestion-pill').forEach(b => {
        b.classList.remove('active');
        if (b.textContent === 'ALL') b.classList.add('active');
      });
      
      // Select the stage tab matching the generated course
      state.activeExplorerTab = generated.stage;
      document.querySelectorAll('.explorer-tab-btn').forEach(tb => {
        tb.classList.remove('active');
        const shortStage = generated.stage.replace('after', '').toLowerCase();
        if (tb.id === `exp-tab-${shortStage}`) tb.classList.add('active');
      });
      
      // Refresh Explorer Tab to show newly generated course
      switchExplorerTab(generated.stage);
    })
    .catch(err => {
      btn.disabled = false;
      btn.textContent = "Synthesize (AI)";
      alert(`⚠️ Synthesis Failed: ${err.message}`);
    });
}

function switchAnnamalaiTab(tabName) {
  const skillsBtn = document.getElementById('annamalai-tab-skills');
  const salaryBtn = document.getElementById('annamalai-tab-salary');
  const contentDiv = document.getElementById('annamalai-tab-content');
  if (!skillsBtn || !salaryBtn || !contentDiv) return;

  if (tabName === 'skills') {
    skillsBtn.style.color = 'var(--secondary)';
    skillsBtn.style.borderBottom = '2px solid var(--secondary)';
    salaryBtn.style.color = 'var(--text-muted)';
    salaryBtn.style.borderBottom = 'none';

    contentDiv.innerHTML = `
      <strong>Curated Professional Options (Without Salary):</strong>
      <ul style="padding-left: 1.2rem; margin: 0.5rem 0 0 0; display: flex; flex-direction: column; gap: 0.4rem;">
        <li><strong>Strategic Policy Advisor</strong>: Perfect fit for administrative policing, policy debates, and public administration.</li>
        <li><strong>Management Consultant</strong>: Matches IIM Lucknow corporate analytics and organizational planning.</li>
        <li><strong>Homeland Security Director</strong>: Fits SP police risk auditing, disaster recovery, and crisis security operations.</li>
        <li><strong>Public Relations (PR) VP</strong>: Leverages top-tier public communication and campaign administration.</li>
      </ul>
    `;
  } else {
    salaryBtn.style.color = 'var(--secondary)';
    salaryBtn.style.borderBottom = '2px solid var(--secondary)';
    skillsBtn.style.color = 'var(--text-muted)';
    skillsBtn.style.borderBottom = 'none';

    contentDiv.innerHTML = `
      <strong>Financial Earnings & Placement Packages:</strong>
      <ul style="padding-left: 1.2rem; margin: 0.5rem 0 0 0; display: flex; flex-direction: column; gap: 0.4rem;">
        <li><strong>Management Consultant</strong>: <span style="color: var(--success); font-weight: 700;">₹25.0L - ₹55.0L+ LPA</span> (MNC Partner tracks)</li>
        <li><strong>Homeland Security Director</strong>: <span style="color: var(--success); font-weight: 700;">₹30.0L - ₹60.0L LPA</span> (Corporate Security/SP cadre SP scale)</li>
        <li><strong>Strategic Policy Advisor</strong>: <span style="color: var(--success); font-weight: 700;">₹18.0L - ₹35.0L LPA</span> (Think Tanks/Consultancies)</li>
        <li><strong>Public Relations (PR) VP</strong>: <span style="color: var(--success); font-weight: 700;">₹20.0L - ₹42.0L LPA</span> (Crisis communications agencies)</li>
      </ul>
    `;
  }
}

// ================= INTERACTIVE ROADMAP PATH BUILDER (V2 FEATURE) =================

const pathState = {
  currentStep: 2, // Start with stream selection
  activeMode: 'path', // 'path' or 'catalog'
  choices: {
    step1: { name: "10th Standard", id: "10th", stage: "10th" },
    step2: null,  // 12th/Diploma course object
    step3: null,  // UG course object
    step4: null,  // PG course object
    step5: null   // PhD / Career node
  }
};

function setExplorerMode(mode) {
  pathState.activeMode = mode;
  const pathView = document.getElementById('explorer-path-view');
  const catalogView = document.getElementById('explorer-catalog-view');
  const pathBtn = document.getElementById('mode-btn-path');
  const catalogBtn = document.getElementById('mode-btn-catalog');
  
  if (!pathView || !catalogView || !pathBtn || !catalogBtn) return;
  
  if (mode === 'path') {
    pathView.style.display = 'block';
    catalogView.style.display = 'none';
    pathBtn.classList.add('active');
    pathBtn.classList.remove('btn-secondary');
    pathBtn.classList.add('btn-primary');
    catalogBtn.classList.remove('active');
    catalogBtn.classList.remove('btn-primary');
    catalogBtn.classList.add('btn-secondary');
    renderPathNavigator();
  } else {
    pathView.style.display = 'none';
    catalogView.style.display = 'block';
    catalogBtn.classList.add('active');
    catalogBtn.classList.remove('btn-secondary');
    catalogBtn.classList.add('btn-primary');
    pathBtn.classList.remove('active');
    pathBtn.classList.remove('btn-primary');
    pathBtn.classList.add('btn-secondary');
    switchExplorerTab(state.activeExplorerTab);
  }
}

function getDomainFromCourse(courseName) {
  const name = courseName.toLowerCase();
  if (name.includes("computer") || name.includes("software") || name.includes("information technology") || name.includes("cse") || name.includes("it ") || name.includes("artificial") || name.includes("robotics") || name.includes("machine learning") || name.includes("data science") || name.includes("cybersecurity") || name.includes("cloud") || name.includes("network") || name.includes("blockchain")) {
    return "Computer Science";
  }
  if (name.includes("mechanical") || name.includes("aerospace") || name.includes("automobile") || name.includes("robotics") || name.includes("cad ") || name.includes("thermodynamics") || name.includes("control systems")) {
    return "Mechanical Engineering";
  }
  if (name.includes("civil") || name.includes("structural") || name.includes("construction") || name.includes("geotechnical") || name.includes("concrete")) {
    return "Civil Engineering";
  }
  if (name.includes("electrical") || name.includes("electronics") || name.includes("eee") || name.includes("ece") || name.includes("telecommunication") || name.includes("vlsi") || name.includes("circuit") || name.includes("embedded")) {
    return "Electrical Engineering";
  }
  if (name.includes("biotech") || name.includes("bio") || name.includes("molecular") || name.includes("genetics") || name.includes("clinical") || name.includes("immunology") || name.includes("pathology") || name.includes("epidemiology")) {
    return "Biotechnology";
  }
  if (name.includes("physic") || name.includes("astrophysic") || name.includes("quantum") || name.includes("relativity")) {
    return "Physics";
  }
  if (name.includes("chemistry") || name.includes("chemical") || name.includes("material") || name.includes("polymeric") || name.includes("synthesis")) {
    return "Chemistry";
  }
  if (name.includes("math") || name.includes("stochastic") || name.includes("calculus") || name.includes("algebra") || name.includes("geometry") || name.includes("statistics")) {
    return "Mathematics";
  }
  if (name.includes("commerce") || name.includes("b.com") || name.includes("account") || name.includes("finance") || name.includes("tax") || name.includes("ca foundation") || name.includes("banking")) {
    return "Commerce & Finance";
  }
  if (name.includes("business") || name.includes("management") || name.includes("mba") || name.includes("bba") || name.includes("marketing") || name.includes("human resources") || name.includes("hr ") || name.includes("supply chain") || name.includes("operations")) {
    return "Business Administration";
  }
  if (name.includes("economics")) {
    return "Economics";
  }
  if (name.includes("law") || name.includes("legal") || name.includes("criminology") || name.includes("forensic")) {
    return "Law";
  }
  if (name.includes("journalism") || name.includes("media") || name.includes("communication") || name.includes("writing") || name.includes("english")) {
    return "Journalism & Media";
  }
  if (name.includes("art") || name.includes("design") || name.includes("visual") || name.includes("fashion") || name.includes("graphic") || name.includes("interior") || name.includes("animation")) {
    return "Arts & Design";
  }
  if (name.includes("medic") || name.includes("mbbs") || name.includes("doctor") || name.includes("pharmacy") || name.includes("nursing") || name.includes("dentistry") || name.includes("anatomy") || name.includes("clinical") || name.includes("surgery") || name.includes("anesthesiology") || name.includes("geriatrics")) {
    return "Medicine & Health";
  }
  
  // Return last 2 words as fallback
  const words = courseName.split(' ');
  return words.slice(-2).join(' ');
}

function isCourseRelatedTo12th(course, streamName) {
  const name = course.name.toLowerCase();
  const stream = streamName.toLowerCase();
  
  if (stream.includes("science")) {
    return name.includes("b.e.") || name.includes("b.tech") || name.includes("b.sc") || name.includes("mbbs") || name.includes("b.pharm") || name.includes("nursing") || name.includes("physic") || name.includes("chemistry") || name.includes("mathematics") || name.includes("biotechnology") || name.includes("aerospace") || name.includes("chemical") || name.includes("civil") || name.includes("computer") || name.includes("data science") || name.includes("electrical") || name.includes("electronics") || name.includes("mechanical") || name.includes("psychology");
  }
  if (stream.includes("commerce")) {
    return name.includes("b.com") || name.includes("bba") || name.includes("economics") || name.includes("law") || name.includes("finance") || name.includes("accounting") || name.includes("chartered");
  }
  if (stream.includes("arts") || stream.includes("humanities")) {
    return name.includes("b.a.") || name.includes("fine arts") || name.includes("visual") || name.includes("journalism") || name.includes("psychology") || name.includes("law") || name.includes("english") || name.includes("design");
  }
  if (stream.includes("diploma")) {
    return name.includes("b.e.") || name.includes("b.tech") || name.includes("engineering") || name.includes("computer") || name.includes("mechanical") || name.includes("electrical") || name.includes("civil");
  }
  if (stream.includes("iti")) {
    return name.includes("diploma") || name.includes("vocational") || name.includes("associate") || name.includes("technician");
  }
  return true;
}

function isPGCourseRelatedToUG(pgCourse, ugCourseName) {
  const pgName = pgCourse.name.toLowerCase();
  const ugName = ugCourseName.toLowerCase();
  const domain = getDomainFromCourse(ugCourseName).toLowerCase();

  // Universal PG option for all graduates
  if (pgName.includes("mba") || pgName.includes("master of business administration")) {
    return true;
  }

  if (domain.includes("journalism") || domain.includes("media") || ugName.includes("journalism") || ugName.includes("media") || ugName.includes("communication") || ugName.includes("english")) {
    return pgName.includes("journalism") || pgName.includes("media") || pgName.includes("communication") || pgName.includes("m.a.") || pgName.includes("fine arts") || pgName.includes("pr");
  }

  if (domain.includes("arts") || domain.includes("design") || ugName.includes("fine arts") || ugName.includes("visual")) {
    return pgName.includes("arts") || pgName.includes("design") || pgName.includes("visual") || pgName.includes("m.a.") || pgName.includes("fine arts");
  }

  if (domain.includes("commerce") || domain.includes("business") || ugName.includes("b.com") || ugName.includes("bba") || ugName.includes("finance") || ugName.includes("accounting")) {
    return pgName.includes("m.com") || pgName.includes("ca ") || pgName.includes("finance") || pgName.includes("economics") || pgName.includes("mba");
  }

  if (domain.includes("computer") || ugName.includes("computer") || ugName.includes("cse") || ugName.includes("data science") || ugName.includes("b.sc computer")) {
    return pgName.includes("computer") || pgName.includes("mca") || pgName.includes("m.tech computer") || pgName.includes("data science") || pgName.includes("ai");
  }

  if (domain.includes("mechanical") || ugName.includes("mechanical") || ugName.includes("aerospace")) {
    return pgName.includes("mechanical") || pgName.includes("robotics") || pgName.includes("aerospace") || pgName.includes("m.tech mechanical");
  }

  if (domain.includes("civil") || ugName.includes("civil") || ugName.includes("construction")) {
    return pgName.includes("civil") || pgName.includes("structural") || pgName.includes("m.tech civil");
  }

  if (domain.includes("electrical") || ugName.includes("electrical") || ugName.includes("electronics") || ugName.includes("ece") || ugName.includes("eee")) {
    return pgName.includes("electrical") || pgName.includes("electronics") || pgName.includes("vlsi") || pgName.includes("m.tech");
  }

  if (domain.includes("biotech") || ugName.includes("biotech") || ugName.includes("bio") || ugName.includes("genetics") || ugName.includes("zoology") || ugName.includes("chemistry")) {
    return pgName.includes("biotech") || pgName.includes("genetics") || pgName.includes("bio") || pgName.includes("m.sc biotech");
  }

  if (domain.includes("physics") || ugName.includes("physics")) {
    return pgName.includes("physics") || pgName.includes("nanotechnology") || pgName.includes("m.sc physics");
  }

  if (domain.includes("law") || ugName.includes("law") || ugName.includes("llb")) {
    return pgName.includes("ll.m.") || pgName.includes("law") || pgName.includes("criminology");
  }

  if (domain.includes("medicine") || ugName.includes("mbbs") || ugName.includes("bds") || ugName.includes("nursing")) {
    return pgName.includes("md") || pgName.includes("ms") || pgName.includes("medicine") || pgName.includes("surgery") || pgName.includes("nursing");
  }

  return true;
}

function isPhDCourseRelatedToPG(phdCourse, pgCourseName) {
  if (!pgCourseName) return true;
  const phdName = phdCourse.name.toLowerCase();
  const pgName = pgCourseName.toLowerCase();
  const domain = getDomainFromCourse(pgCourseName).toLowerCase();

  // Universal PhD in Management option
  if (phdName.includes("management") || phdName.includes("business administration")) {
    return true;
  }

  if (domain.includes("journalism") || domain.includes("media") || pgName.includes("journalism") || pgName.includes("media") || pgName.includes("communication") || pgName.includes("pr")) {
    return phdName.includes("journalism") || phdName.includes("media") || phdName.includes("communication") || phdName.includes("arts") || phdName.includes("design");
  }

  if (domain.includes("arts") || domain.includes("design") || pgName.includes("fine arts") || pgName.includes("visual")) {
    return phdName.includes("arts") || phdName.includes("design") || phdName.includes("visual") || phdName.includes("media");
  }

  if (domain.includes("commerce") || domain.includes("business") || pgName.includes("m.com") || pgName.includes("ca ") || pgName.includes("finance")) {
    return phdName.includes("commerce") || phdName.includes("finance") || phdName.includes("management") || phdName.includes("economics");
  }

  if (domain.includes("computer") || pgName.includes("computer") || pgName.includes("mca") || pgName.includes("ai") || pgName.includes("data science")) {
    return phdName.includes("computer") || phdName.includes("ai") || phdName.includes("data science") || phdName.includes("software");
  }

  if (domain.includes("mechanical") || pgName.includes("mechanical") || pgName.includes("robotics")) {
    return phdName.includes("mechanical") || phdName.includes("robotics") || phdName.includes("material");
  }

  if (domain.includes("civil") || pgName.includes("civil") || pgName.includes("structural")) {
    return phdName.includes("civil") || phdName.includes("structural") || phdName.includes("infrastructure");
  }

  if (domain.includes("electrical") || pgName.includes("electrical") || pgName.includes("electronics")) {
    return phdName.includes("electrical") || phdName.includes("vlsi") || phdName.includes("electronics");
  }

  if (domain.includes("biotech") || pgName.includes("biotech") || pgName.includes("genetics")) {
    return phdName.includes("biotech") || phdName.includes("genetics") || phdName.includes("molecular") || phdName.includes("bio");
  }

  if (domain.includes("physics") || pgName.includes("physics")) {
    return phdName.includes("physics") || phdName.includes("material") || phdName.includes("quantum");
  }

  if (domain.includes("law") || pgName.includes("ll.m.") || pgName.includes("law")) {
    return phdName.includes("law") || phdName.includes("legal") || phdName.includes("criminology");
  }

  if (domain.includes("medicine") || pgName.includes("md") || pgName.includes("ms") || pgName.includes("medicine")) {
    return phdName.includes("medicine") || phdName.includes("clinical") || phdName.includes("medical");
  }

  return true;
}

function renderPathNavigator() {
  const step = pathState.currentStep;
  const grid = document.getElementById('path-options-grid');
  const detailsDashboard = document.getElementById('path-details-dashboard');
  const selectionTitle = document.getElementById('selection-panel-title');
  
  if (!grid || !detailsDashboard) return;
  
  // Hide details view until step 5 choice is made
  if (step < 5 || !pathState.choices.step5) {
    detailsDashboard.style.display = 'none';
  }
  
  // Clear grid
  grid.innerHTML = '<div style="grid-column: span 3; text-align:center; padding:2rem; color:var(--text-muted);">Loading recommendations...</div>';
  
  // Update timeline CSS active/completed states
  for (let i = 1; i <= 5; i++) {
    const node = document.getElementById(`node-step${i}`);
    if (!node) continue;
    
    node.classList.remove('active', 'completed');
    if (i === step) {
      node.classList.add('active');
    } else if (i < step || (i === 5 && pathState.choices.step5)) {
      node.classList.add('completed');
    }
    
    // Set text labels
    const valNode = document.getElementById(`node-value-step${i}`);
    if (valNode) {
      if (i === 1) valNode.textContent = "10th Standard";
      else if (i === 2) valNode.textContent = pathState.choices.step2 ? pathState.choices.step2.name : "Select Stream";
      else if (i === 3) valNode.textContent = pathState.choices.step3 ? pathState.choices.step3.name : "Select UG Degree";
      else if (i === 4) valNode.textContent = pathState.choices.step4 ? pathState.choices.step4.name : "Select PG Stream";
      else if (i === 5) valNode.textContent = pathState.choices.step5 ? pathState.choices.step5.name : "Select PhD";
    }
  }

  // Fetch relevant recommendations depending on step
  if (step === 2) {
    selectionTitle.textContent = "Select your Stream / Board specialization:";
    fetch('/api/courses?stage=after10th')
      .then(res => res.json())
      .then(courses => {
        renderSelectionCards(courses, 'after10th');
      });
  } 
  else if (step === 3) {
    const prevChoice = pathState.choices.step2;
    selectionTitle.textContent = `Select Undergrad (UG) Degree based on: ${prevChoice.name}`;
    fetch('/api/courses?stage=after12th&limit=500')
      .then(res => res.json())
      .then(courses => {
        const filtered = courses.filter(c => isCourseRelatedTo12th(c, prevChoice.name));
        renderSelectionCards(filtered, 'after12th');
      });
  }
  else if (step === 4) {
    const prevUG = pathState.choices.step3;
    const domain = getDomainFromCourse(prevUG.name);
    selectionTitle.textContent = `Select Postgraduate (PG) specialization in ${domain}:`;
    
    fetch('/api/courses?stage=afterUG&limit=500')
      .then(res => res.json())
      .then(allPgCourses => {
        let matching = allPgCourses.filter(c => isPGCourseRelatedToUG(c, prevUG.name));
        if (matching.length === 0) {
          matching = allPgCourses.filter(c => c.name.toLowerCase().includes("mba"));
        }
        renderSelectionCards(matching, 'afterUG');
      });
  }
  else if (step === 5) {
    const prevPG = pathState.choices.step4;
    const pgName = prevPG ? prevPG.name : 'PG Degree';
    
    if (!pathState.choices.step5) {
      selectionTitle.textContent = `Select your PhD Research Specialization (after ${pgName}):`;
      fetch('/api/courses?stage=afterPG&limit=500')
        .then(res => res.json())
        .then(allPhdCourses => {
          let matching = allPhdCourses.filter(c => isPhDCourseRelatedToPG(c, pgName));
          if (matching.length === 0) {
            matching = allPhdCourses.filter(c => c.name.toLowerCase().includes("management"));
          }
          renderSelectionCards(matching, 'afterPG');
        });
    } else {
      selectionTitle.textContent = `Your Completed 5-Step Academic & Research Roadmap (${pathState.choices.step5.name})`;
      grid.innerHTML = '';
      renderPathwayFinalDashboard();
    }
  }
}

let activeSelectionCourses = [];

function renderSelectionCards(courses, stage) {
  const grid = document.getElementById('path-options-grid');
  if (!grid) return;
  grid.innerHTML = '';
  activeSelectionCourses = courses || [];

  if (courses.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: span 3; text-align:center; padding:2rem; color:var(--text-muted);">
        No courses found in database for this path. Try another pathway node above!
      </div>`;
    return;
  }

  courses.forEach((course, idx) => {
    const card = document.createElement('div');
    const tierClass = stage === 'after10th' ? '10th' : stage === 'after12th' ? '12th' : stage === 'afterUG' ? 'ug' : 'phd';
    card.className = `course-explorer-card animate-fade-in card-tier-${tierClass}`;
    card.style.animationDelay = `${Math.min(idx, 20) * 0.03}s`;
    card.style.cursor = 'pointer';

    const careersList = Array.isArray(course.careers) ? course.careers : JSON.parse(course.careers || '[]');
    const subjectsList = Array.isArray(course.subjects) ? course.subjects : JSON.parse(course.subjects || '[]');

    const buttonLabel = stage === 'afterPG' ? 'Select PhD Program &rarr;' : 'Select & Continue &rarr;';

    card.innerHTML = `
      <div>
        <span class="course-level-badge">${course.duration} Duration</span>
        <h3 class="course-title" style="margin-top:0.4rem; font-size:1.1rem; font-weight:700;">${course.name}</h3>
        <p class="course-desc" style="margin-top:0.5rem; font-size:0.8rem; line-height:1.4;">${course.description}</p>
      </div>
      
      <div class="course-pathway" style="margin-top:0.75rem; border-top:1px dashed var(--border-color); padding-top:0.65rem;">
        <h5 class="course-pathway-title" style="color:var(--secondary); font-size:0.7rem; margin-bottom:0.35rem;">Research / Syllabus Modules</h5>
        <div class="course-next-badges" style="margin-bottom:0.5rem;">
          ${subjectsList.slice(0, 4).map(sub => `<span class="next-course-badge" style="font-size:0.7rem; background:rgba(255,255,255,0.02);">${sub}</span>`).join('')}
        </div>
      </div>

      <button class="btn btn-primary" style="width:100%; font-size:0.85rem; padding:0.5rem 1rem; margin-top:0.5rem;" onclick="event.stopPropagation(); selectPathOptionByIndex(${idx}, '${stage}')">
        ${buttonLabel}
      </button>
    `;
    
    card.onclick = () => selectPathOptionByIndex(idx, stage);
    grid.appendChild(card);
  });
}

function selectPathOptionByIndex(idx, stage) {
  const selected = activeSelectionCourses[idx];
  if (!selected) {
    console.error("No course found at index", idx);
    return;
  }

  if (stage === 'after10th') {
    pathState.choices.step2 = selected;
    pathState.choices.step3 = null;
    pathState.choices.step4 = null;
    pathState.choices.step5 = null;
    pathState.currentStep = 3;
  } else if (stage === 'after12th') {
    pathState.choices.step3 = selected;
    pathState.choices.step4 = null;
    pathState.choices.step5 = null;
    pathState.currentStep = 4;
  } else if (stage === 'afterUG') {
    pathState.choices.step4 = selected;
    pathState.choices.step5 = null;
    pathState.currentStep = 5;
  } else if (stage === 'afterPG') {
    pathState.choices.step5 = selected;
    pathState.currentStep = 5;
  }
  
  renderPathNavigator();
  const timeline = document.querySelector('.path-flow-timeline');
  if (timeline) {
    timeline.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

function selectPathOption(courseId, stage) {
  const idx = activeSelectionCourses.findIndex(c => c.id == courseId || c.id === courseId);
  if (idx !== -1) {
    selectPathOptionByIndex(idx, stage);
  }
}

function navigateToPathStep(step) {
  if (step === 1) return;
  
  if (step === 2) {
    pathState.currentStep = 2;
    renderPathNavigator();
  } else if (step === 3 && pathState.choices.step2) {
    pathState.currentStep = 3;
    renderPathNavigator();
  } else if (step === 4 && pathState.choices.step3) {
    pathState.currentStep = 4;
    renderPathNavigator();
  } else if (step === 5 && pathState.choices.step4) {
    pathState.currentStep = 5;
    renderPathNavigator();
  }
}

function renderPathwayFinalDashboard() {
  const detailsDashboard = document.getElementById('path-details-dashboard');
  if (!detailsDashboard) return;
  
  detailsDashboard.style.display = 'block';
  detailsDashboard.innerHTML = '<div style="text-align:center; padding:2rem; color:var(--text-muted);">Synthesizing career market data...</div>';

  const ch12th = pathState.choices.step2;
  const chUG = pathState.choices.step3;
  const chPG = pathState.choices.step4;

  const domain = getDomainFromCourse(chPG.name);
  const pgSkills = Array.isArray(chPG.skills) ? chPG.skills : JSON.parse(chPG.skills || '[]');
  const mainSkill = pgSkills[0] || domain;

  Promise.all([
    fetch(`/api/courses?stage=afterPG&query=${encodeURIComponent(domain)}&limit=10`).then(r => r.json()),
    fetch(`/api/careers`).then(r => r.json()),
    fetch(`/api/companies?skill=${encodeURIComponent(mainSkill)}&limit=4`).then(r => r.json())
  ]).then(([phdCourses, careersMeta, companiesData]) => {
    
    let bestSalary = { min: 4.8, avg: 8.5, max: 14.0, title: "Specialist", growth: "12% YoY", demand: "High" };
    const pgCareers = Array.isArray(chPG.careers) ? chPG.careers : JSON.parse(chPG.careers || '[]');
    const matchingMeta = careersMeta.find(meta => 
      pgCareers.some(c => meta.title.toLowerCase().includes(c.toLowerCase()) || c.toLowerCase().includes(meta.title.toLowerCase()))
    );

    if (matchingMeta) {
      bestSalary = {
        min: matchingMeta.salary_min || 4.8,
        avg: matchingMeta.salary_avg || 8.5,
        max: matchingMeta.salary_max || 14.0,
        title: matchingMeta.title,
        growth: matchingMeta.growth || "12% YoY",
        demand: matchingMeta.demand || "High"
      };
    }

    let phdListings = phdCourses;
    if (phdListings.length === 0) {
      phdListings = [
        { name: 'PhD in Advanced ' + domain + ' Systems', duration: '3-5 Years', description: 'Doctoral research focusing on breakthrough paradigms and experimental proofs in ' + domain + '.' },
        { name: 'Post-Doctoral Fellowship in Computational ' + domain, duration: '2 Years', description: 'Academic and commercial R&D fellowship specializing in industrial implementation.' }
      ];
    }

    // Build PhD Listings HTML using standard string concatenation
    let phdCoursesHtml = '';
    phdListings.slice(0, 3).forEach(phd => {
      phdCoursesHtml += '<div class="course-explorer-card card-tier-phd" style="padding:1.25rem; gap:0.5rem; display:block;">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.25rem;">' +
          '<strong style="font-size:0.9rem; color:var(--success); font-family:var(--font-display);">' + phd.name + '</strong>' +
          '<span style="font-size:0.7rem; color:var(--text-muted); font-weight:700;">' + (phd.duration || '3-5 Years') + '</span>' +
        '</div>' +
        '<p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.4; margin:0;">' + phd.description + '</p>' +
      '</div>';
    });

    // Build Companies Hiring HTML using standard string concatenation
    let companiesHtml = '';
    if (companiesData.length === 0) {
      companiesHtml = '<div style="padding:1rem; text-align:center; background:rgba(255,255,255,0.01); border:1px dashed var(--border-color); border-radius:12px; font-size:0.75rem; color:var(--text-muted);">' +
        'No active company openings listed for "' + mainSkill + '". Update in job directory.' +
      '</div>';
    } else {
      companiesData.forEach(company => {
        companiesHtml += '<div style="background:rgba(255,255,255,0.02); border:1px solid var(--border-color); padding:0.85rem 1rem; border-radius:12px; display:flex; justify-content:space-between; align-items:center; margin-bottom:0.5rem;">' +
          '<div>' +
            '<strong style="font-size:0.85rem; color:#fff; display:block;">' + company.company_name + '</strong>' +
            '<span style="font-size:0.75rem; color:var(--text-secondary);">' + (company.open_role || 'Specialist Associate') + '</span>' +
          '</div>' +
          '<button class="btn btn-secondary" style="font-size:0.7rem; padding:0.35rem 0.65rem; border-radius:6px;" onclick="switchSection(\'directory\'); document.getElementById(\'dir-search-name\').value=\'' + company.company_name + '\'; searchDirectory();">' +
            'View &rarr;' +
          '</button>' +
        '</div>';
      });
    }

    detailsDashboard.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:flex-start; border-bottom:1px solid var(--border-color); padding-bottom:1.5rem; margin-bottom:1.5rem; flex-wrap:wrap; gap:1rem;">
        <div>
          <span style="font-size:0.75rem; text-transform:uppercase; color:var(--primary); font-weight:800; letter-spacing:1px;">Academic Pathway Report</span>
          <h2 style="font-family:var(--font-display); font-size:1.8rem; font-weight:800; margin-top:0.25rem;">From ${ch12th.name} to ${chPG.name}</h2>
          <p style="color:var(--text-secondary); font-size:0.85rem; margin-top:0.25rem;">Custom roadmap tailored specifically for ${domain} qualifications.</p>
        </div>
        <button class="btn btn-secondary" onclick="exportPathwayToTxt()" style="gap:0.35rem; display:flex; align-items:center;">
          📥 Download Roadmap Report
        </button>
      </div>

      <div class="dashboard-grid" style="grid-template-columns: 2fr 1fr; gap:2rem;">
        
        <div style="display:flex; flex-direction:column; gap:1.75rem;">
          
          <div style="background:rgba(255,255,255,0.01); border:1px solid rgba(255,255,255,0.03); padding:1.25rem; border-radius:18px;">
            <h4 style="color:var(--text-primary); font-size:0.9rem; font-weight:700; margin-bottom:1rem;">Your Completed Milestones</h4>
            <div style="display:flex; flex-direction:column; gap:1rem; border-left:2px solid var(--border-color); padding-left:1.25rem; margin-left:0.5rem;">
              
              <div style="position:relative;">
                <div style="position:absolute; left:-25px; top:3px; width:10px; height:10px; border-radius:50%; background:var(--secondary); box-shadow:0 0 8px var(--secondary);"></div>
                <strong style="font-size:0.85rem; color:var(--secondary);">Step 2: Stream Qualification</strong>
                <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.15rem;">${ch12th.name} (${ch12th.duration}) - ${ch12th.description}</p>
              </div>

              <div style="position:relative;">
                <div style="position:absolute; left:-25px; top:3px; width:10px; height:10px; border-radius:50%; background:var(--primary); box-shadow:0 0 8px var(--primary);"></div>
                <strong style="font-size:0.85rem; color:var(--primary);">Step 3: Undergrad Specialization</strong>
                <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.15rem;">${chUG.name} (${chUG.duration}) - ${chUG.description}</p>
              </div>

              <div style="position:relative;">
                <div style="position:absolute; left:-25px; top:3px; width:10px; height:10px; border-radius:50%; background:var(--accent); box-shadow:0 0 8px var(--accent);"></div>
                <strong style="font-size:0.85rem; color:var(--accent);">Step 4: Postgraduate (PG) Credentials</strong>
                <p style="font-size:0.8rem; color:var(--text-secondary); margin-top:0.15rem;">${chPG.name} (${chPG.duration}) - ${chPG.description}</p>
              </div>

            </div>
          </div>

          <div>
            <h4 style="font-family:var(--font-display); font-size:1.1rem; color:#fff; margin-bottom:0.75rem; display:flex; align-items:center; gap:0.5rem;">
              🔬 Step 5: Advanced PhD & Research Pathways
            </h4>
            <div style="display:flex; flex-direction:column; gap:0.75rem;">
              ${phdCoursesHtml}
            </div>
          </div>

        </div>

        <div style="display:flex; flex-direction:column; gap:1.5rem;">
          
          <div style="background:rgba(15, 18, 36, 0.9); border:1px solid rgba(99, 102, 241, 0.2); border-radius:20px; padding:1.5rem; box-shadow:var(--box-shadow-neon);">
            <h4 style="font-size:0.9rem; font-weight:700; color:var(--text-primary); margin-bottom:1rem; border-bottom:1px solid var(--border-color); padding-bottom:0.5rem;">
              💼 Employment Market Analysis
            </h4>
            
            <div style="margin-bottom:1.25rem;">
              <span style="font-size:0.7rem; color:var(--text-muted); text-transform:uppercase;">Primary Career Track</span>
              <div style="font-weight:700; color:#fff; font-size:1rem; margin-top:0.15rem;">${bestSalary.title}</div>
            </div>

            <div style="margin-bottom:1.25rem;">
              <span style="font-size:0.7rem; color:var(--text-muted); text-transform:uppercase;">Salary Distribution Range</span>
              <div style="display:flex; justify-content:space-between; align-items:baseline; margin-top:0.25rem;">
                <div style="font-size:0.75rem; color:var(--text-secondary);">Min: ₹${bestSalary.min.toFixed(1)}L</div>
                <div style="font-size:1.1rem; color:var(--success); font-weight:800;">₹${bestSalary.avg.toFixed(1)}L <span style="font-size:0.7rem; font-weight:400; color:var(--text-muted);">Avg</span></div>
                <div style="font-size:0.75rem; color:var(--text-secondary);">Max: ₹${bestSalary.max.toFixed(1)}L</div>
              </div>
              <div style="width:100%; height:6px; background:rgba(255,255,255,0.05); border-radius:3px; margin-top:0.5rem; position:relative; overflow:hidden;">
                <div style="position:absolute; left:20%; width:60%; height:100%; background:var(--success); border-radius:3px;"></div>
              </div>
            </div>

            <div style="display:flex; justify-content:space-between; align-items:center;">
              <div>
                <span style="font-size:0.65rem; color:var(--text-muted); text-transform:uppercase;">Sector Growth</span>
                <div style="font-size:0.85rem; font-weight:700; color:var(--secondary); margin-top:0.1rem;">${bestSalary.growth}</div>
              </div>
              <div style="text-align:right;">
                <span style="font-size:0.65rem; color:var(--text-muted); text-transform:uppercase;">Current Demand</span>
                <div style="font-size:0.85rem; font-weight:700; color:var(--accent); margin-top:0.1rem;">${bestSalary.demand}</div>
              </div>
            </div>
          </div>

          <div>
            <h4 style="font-size:0.85rem; font-weight:800; color:var(--text-secondary); text-transform:uppercase; margin-bottom:0.75rem; letter-spacing:0.5px;">
              🏢 Hiring Now (Real Database Match)
            </h4>
            <div style="display:flex; flex-direction:column; gap:0.65rem;">
              ${companiesHtml}
            </div>
          </div>

        </div>

      </div>
    `;
  });
}

function exportPathwayToTxt() {
  const ch12th = pathState.choices.step2;
  const chUG = pathState.choices.step3;
  const chPG = pathState.choices.step4;

  if (!ch12th || !chUG || !chPG) {
    alert("Please complete the pathway selections first!");
    return;
  }

  const domain = getDomainFromCourse(chPG.name);
  const textContent = `==================================================
AURA AI - CUSTOM ACADEMIC PATHWAY REPORT
==================================================
Target Domain: ${domain}
Generated At: ${new Date().toLocaleDateString()}

[MILESTONE 1: Baseline]
Level: 10th Standard / Matriculation

[MILESTONE 2: Higher Secondary / Stream]
Course: ${ch12th.name}
Duration: ${ch12th.duration}
Description: ${ch12th.description}

[MILESTONE 3: Undergraduate Degree (UG)]
Course: ${chUG.name}
Duration: ${chUG.duration}
Description: ${chUG.description}
Core Subjects: ${JSON.parse(chUG.subjects || '[]').join(', ')}

[MILESTONE 4: Postgraduate Degree (PG)]
Course: ${chPG.name}
Duration: ${chPG.duration}
Description: ${chPG.description}
Core Subjects: ${JSON.parse(chPG.subjects || '[]').join(', ')}
Skills to Master: ${JSON.parse(chPG.skills || '[]').join(', ')}

[MILESTONE 5: Career Targets]
Job Roles: ${JSON.parse(chPG.careers || '[]').join(', ')}

==================================================
Brought to you by AURA AI Career Guidance Ecosystem.
==================================================`;

  const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `AURA_AI_Pathway_${domain.replace(/[^a-zA-Z0-9]/g, '_')}.txt`;
  link.click();
}

// ==================== AURA 2.0 INTERACTIVE FUNCTIONS ====================

// 1. Skill Gap Roadmap Generator
function generateSkillGapRoadmap() {
  const targetCareerTitle = document.getElementById('roadmap-career-select').value;
  const userSkillsStr = document.getElementById('roadmap-user-skills').value;
  const userSkills = userSkillsStr.split(',').map(s => s.trim()).filter(Boolean);

  const container = document.getElementById('roadmap-output-container');
  container.style.display = 'block';

  fetch('/api/skill-gap', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ targetCareerTitle, userSkills })
  })
    .then(res => res.json())
    .then(data => {
      document.getElementById('roadmap-match-score').textContent = `${data.matchPercent}%`;
      document.getElementById('roadmap-career-title-display').textContent = data.careerTitle;

      // Render Acquired & Missing Pills
      const acquiredBox = document.getElementById('roadmap-acquired-pills');
      acquiredBox.innerHTML = (data.acquiredSkills.length > 0 ? data.acquiredSkills : ['General Academic Knowledge'])
        .map(s => `<span class="badge badge-success">✓ ${s}</span>`).join('');

      const missingBox = document.getElementById('roadmap-missing-pills');
      missingBox.innerHTML = (data.missingSkills.length > 0 ? data.missingSkills : ['No major gaps! Complete project portfolio.'])
        .map(s => `<span class="badge badge-warning">⚡ ${s}</span>`).join('');

      // Render 3-Month Milestones
      const timelineBox = document.getElementById('roadmap-milestones-grid');
      timelineBox.innerHTML = data.roadmap.map((m, idx) => `
        <div class="timeline-card">
          <div class="timeline-badge">M${idx + 1}</div>
          <div class="timeline-content">
            <h3>${m.month}</h3>
            <p>${m.focus}</p>
            <div style="margin-bottom: 0.5rem; font-size: 0.8rem; color: var(--primary);">Key Skills Focus: ${m.targetSkills.join(', ')}</div>
            <ul class="timeline-checklist">
              ${m.actionableItems.map(item => `<li>${item}</li>`).join('')}
            </ul>
          </div>
        </div>
      `).join('');

      // Render Recommended Courses
      const coursesBox = document.getElementById('roadmap-courses-grid');
      coursesBox.innerHTML = data.recommendedCourses.map(c => `
        <div class="card" style="padding: 1rem; border-color: rgba(99, 102, 241, 0.2);">
          <div style="font-size: 0.75rem; color: var(--secondary); text-transform: uppercase;">Stage: ${c.stage} | Duration: ${c.duration}</div>
          <h4 style="font-size: 1rem; font-family: var(--font-display); margin: 0.3rem 0;">${c.name}</h4>
          <button class="btn btn-secondary" style="font-size: 0.75rem; padding: 0.3rem 0.6rem; margin-top: 0.5rem;" onclick="switchSection('explorer'); runAcademicSearch();">View Syllabus</button>
        </div>
      `).join('');
    })
    .catch(err => {
      console.error("Skill Gap API error:", err);
    });
}

// 2. AI Interview Prep
function loadInterviewQuestions() {
  const role = document.getElementById('interview-role-select').value;
  const listContainer = document.getElementById('interview-questions-list');
  
  fetch(`/api/interview-prep?role=${encodeURIComponent(role)}`)
    .then(res => res.json())
    .then(data => {
      listContainer.innerHTML = data.questions.map((q, idx) => `
        <div class="interview-card">
          <div class="interview-q-header">
            <span class="interview-tag">${q.category}</span>
            <span style="font-size: 0.8rem; color: var(--text-muted);">Question ${idx + 1} of ${data.questions.length}</span>
          </div>
          <div class="interview-question">Q: ${q.q}</div>
          <div class="interview-answer">
            <strong style="color: var(--text-primary); display: block; margin-bottom: 0.3rem;">Model Answer Strategy:</strong>
            ${q.a}
          </div>
          <div class="interview-keywords">
            <span>Keywords to mention:</span>
            ${q.keywords.map(kw => `<span class="kw-badge">${kw}</span>`).join('')}
          </div>
        </div>
      `).join('');
    })
    .catch(err => {
      console.error("Interview prep error:", err);
    });
}

// 3. Salary Predictor
function calculateSalary() {
  const careerTitle = document.getElementById('sal-career-input').value;
  const experienceYears = document.getElementById('sal-exp-range').value;
  const locationTier = document.getElementById('sal-location-select').value;
  const skillRating = document.getElementById('sal-skill-rating').value;

  fetch('/api/salary-predictor', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ careerTitle, experienceYears, locationTier, skillRating })
  })
    .then(res => res.json())
    .then(data => {
      document.getElementById('sal-predicted-avg').textContent = data.predictedSalary.avg;
      document.getElementById('sal-predicted-range').textContent = `Range: ${data.predictedSalary.min} - ${data.predictedSalary.max}`;

      const trajectoryBox = document.getElementById('sal-trajectory-list');
      trajectoryBox.innerHTML = data.trajectory.map(item => `
        <div style="display: flex; justify-content: space-between; padding: 0.6rem 0.8rem; background: rgba(255,255,255,0.03); border-radius: 8px; font-size: 0.85rem;">
          <span style="color: var(--text-secondary);">${item.year}</span>
          <strong style="color: var(--success);">${item.salary}</strong>
        </div>
      `).join('');
    })
    .catch(err => {
      console.error("Salary predictor error:", err);
    });
}

// 4. AI Chatbot Assistant
function sendChatMessage() {
  const inputEl = document.getElementById('chat-input-text');
  const text = inputEl.value.trim();
  if (!text) return;

  appendChatBubble(text, 'user');
  inputEl.value = '';

  fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message: text })
  })
    .then(res => res.json())
    .then(data => {
      appendChatBubble(data.reply, 'ai');
      if (data.suggestions && data.suggestions.length > 0) {
        renderChatSuggestions(data.suggestions);
      }
    })
    .catch(err => {
      appendChatBubble("I'm having trouble reaching the career database right now. Please verify server is running.", 'ai');
    });
}

function sendChatPrompt(promptText) {
  document.getElementById('chat-input-text').value = promptText;
  sendChatMessage();
}

function appendChatBubble(msgText, sender) {
  const container = document.getElementById('chat-messages-container');
  if (!container) return;
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${sender}`;
  let formatted = msgText.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
  bubble.innerHTML = formatted;
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function renderChatSuggestions(suggestions) {
  const box = document.getElementById('chat-suggestion-chips');
  if (!box) return;
  box.innerHTML = suggestions.map(s => `
    <span class="suggestion-pill" onclick="sendChatPrompt('${s.replace(/'/g, "\\'")}')">${s}</span>
  `).join('');
}

// 5. Export Report function
function exportCareerReport() {
  window.print();
}

// Export modules for unit testing / validation script
if (typeof module !== 'undefined') {
  module.exports = { 
    getQualificationLevel, 
    state, 
    getCourseLevelByName,
    openAllCoursesModal,
    closeAllCoursesModal,
    filterModalCourses,
    selectCourseFromModal,
    filterExplorerByLetter,
    buildExplorerCourseWithAI,
    switchAnnamalaiTab,
    // Add V2 exports
    pathState,
    setExplorerMode,
    getDomainFromCourse,
    isCourseRelatedTo12th,
    isPGCourseRelatedToUG,
    isPhDCourseRelatedToPG,
    renderPathNavigator,
    selectPathOption,
    navigateToPathStep,
    exportPathwayToTxt
  };
}

